from decimal import Decimal


def subtotal(items):
    return sum((Decimal(price) * count for price, count in items), Decimal("0"))


assert subtotal([("1.99", 2), ("2.50", 1)]) == Decimal("6.48")
assert subtotal([]) == Decimal("0")
print("PASS 902")
