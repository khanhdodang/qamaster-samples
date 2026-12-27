from collections.abc import Callable


def active(expires: int, now: Callable[[], int]) -> bool:
    return now() < expires


assert active(100, lambda: 99)
assert not active(100, lambda: 100)
assert not active(100, lambda: 101)
print("PASS 899")
