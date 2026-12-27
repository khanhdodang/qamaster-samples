from typing import Protocol


class Client(Protocol):
    def status(self, order_id: str) -> str: ...
class Orders:
    def __init__(self, client: Client):
        self.client = client

    def paid(self, order_id: str) -> bool:
        return self.client.status(order_id) == "PAID"


class Fake:
    def status(self, order_id: str) -> str:
        return "PAID" if order_id == "A" else "PENDING"


orders = Orders(Fake())
assert orders.paid("A")
assert not orders.paid("B")
print("PASS 900")
