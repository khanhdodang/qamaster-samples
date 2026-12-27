def coupon(value: str) -> bool:
    return bool(value.strip())


assert not coupon(" ")
assert not coupon("")
assert coupon(" SAVE ")
assert not coupon("\t")
print("PASS 904")
