from dataclasses import dataclass


@dataclass(frozen=True)
class Success:
    order_id: str


@dataclass(frozen=True)
class Failure:
    code: str


def label(result: Success | Failure) -> str:
    match result:
        case Success(order_id):
            return order_id
        case Failure(code):
            return code


assert label(Success("order-1")) == "order-1"
assert label(Failure("INVALID_CART")) == "INVALID_CART"
print("PASS 892")
