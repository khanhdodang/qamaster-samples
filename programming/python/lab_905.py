def checkout(quantity):
    return (
        {"status": 201, "orders": 1} if quantity > 0 else {"status": 422, "orders": 0}
    )


assert checkout(1) == {"status": 201, "orders": 1}
assert checkout(0) == {"status": 422, "orders": 0}
print("PASS 905")
