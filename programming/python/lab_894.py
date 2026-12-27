from dataclasses import dataclass, field


@dataclass
class Cart:
    item: dict = field(default_factory=lambda: {"sku": "BOOK-1", "quantity": 1})


first, second = Cart(), Cart()
first.item["quantity"] = 5
assert second.item["quantity"] == 1
print("PASS 894")
