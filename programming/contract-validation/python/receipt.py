def validate_receipt(items, declared_total):
    """Validate synthetic line amounts in integer minor currency units."""
    if type(declared_total) is not int or declared_total < 0:
        return False
    if not isinstance(items, list) or not items:
        return False
    seen = set()
    total = 0
    for item in items:
        if not isinstance(item, dict):
            return False
        key, quantity, unit = item.get("id"), item.get("quantity"), item.get("unit")
        if not isinstance(key, str) or not key.strip() or key in seen:
            return False
        if type(quantity) is not int or quantity <= 0:
            return False
        if type(unit) is not int or unit < 0:
            return False
        seen.add(key)
        total += quantity * unit
    return total == declared_total
