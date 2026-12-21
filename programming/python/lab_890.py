changes = "docs/readme.md\napi/cart.json\napi/cart.json\napi/login.json"
paths = sorted({p for p in changes.splitlines() if p.startswith("api/")})
assert paths == ["api/cart.json", "api/login.json"]
print("PASS 890")
