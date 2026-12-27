def shipping(order):
    return bool(order.get("address"))


def digital(order):
    return bool(order.get("email"))


def check(order, policy):
    return policy(order)


order = {"email": "x@example.test"}
assert not check(order, shipping)
assert check(order, digital)
print("PASS 901")
