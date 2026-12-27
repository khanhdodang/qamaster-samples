import json


def is_cart(value):
    return (
        isinstance(value, dict)
        and type(value.get("quantity")) is int
        and value["quantity"] >= 0
    )


assert is_cart(json.loads('{"quantity":2}'))
assert not is_cart(json.loads('{"quantity":"2"}'))
assert not is_cart({"quantity": True})
print("PASS 891")
