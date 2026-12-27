from contextlib import contextmanager

events = []


@contextmanager
def fixture():
    try:
        yield
    finally:
        events.append("released")


try:
    with fixture():
        raise ValueError("contract mismatch")
except ValueError as error:
    assert str(error) == "contract mismatch"
else:
    raise AssertionError("expected exception")
assert events == ["released"]
print("PASS 898")
