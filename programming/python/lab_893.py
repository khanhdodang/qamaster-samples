def valid(n):
    return type(n) is int and 1 <= n <= 99


for q, expected in [
    (0, False),
    (1, True),
    (99, True),
    (100, False),
    (1.5, False),
    (True, False),
]:
    assert valid(q) == expected, f"quantity={q}"
print("PASS 893")
