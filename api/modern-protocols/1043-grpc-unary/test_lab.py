from concurrent.futures import ThreadPoolExecutor
import threading

import grpc
import pytest
import inventory_pb2 as pb
import inventory_pb2_grpc as rpc


class Inventory(rpc.InventoryServicer):
    def __init__(self, release):
        self.release = release

    def Lookup(self, request, context):
        if request.sku == "slow":
            self.release.wait(2)
        if not request.sku.strip():
            context.abort(grpc.StatusCode.INVALID_ARGUMENT, "sku required")
        if request.sku != "BOOK-1":
            context.abort(grpc.StatusCode.NOT_FOUND, "unknown sku")
        return pb.LookupResponse(sku=request.sku, available=3)


@pytest.fixture
def stub():
    release = threading.Event()
    with ThreadPoolExecutor(max_workers=2) as workers:
        server = grpc.server(workers)
        rpc.add_InventoryServicer_to_server(Inventory(release), server)
        port = server.add_insecure_port("127.0.0.1:0")
        assert port > 0
        server.start()
        try:
            with grpc.insecure_channel(f"127.0.0.1:{port}") as channel:
                grpc.channel_ready_future(channel).result(timeout=3)
                yield rpc.InventoryStub(channel)
        finally:
            release.set()
            server.stop(grace=0).wait(3)


def test_lookup(stub):
    response = stub.Lookup(pb.LookupRequest(sku="BOOK-1"), timeout=1)
    assert (response.sku, response.available) == ("BOOK-1", 3)


@pytest.mark.parametrize(
    "sku,code", [("", grpc.StatusCode.INVALID_ARGUMENT),
                 ("MISSING", grpc.StatusCode.NOT_FOUND)]
)
def test_status(stub, sku, code):
    with pytest.raises(grpc.RpcError) as exc:
        stub.Lookup(pb.LookupRequest(sku=sku), timeout=1)
    assert exc.value.code() == code


def test_deadline(stub):
    with pytest.raises(grpc.RpcError) as exc:
        stub.Lookup(pb.LookupRequest(sku="slow"), timeout=0.05)
    assert exc.value.code() == grpc.StatusCode.DEADLINE_EXCEEDED
