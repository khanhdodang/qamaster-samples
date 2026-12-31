import pytest


def reserve(stock, quantity):
    if type(quantity) is not int or not 1 <= quantity <= stock["available"]:
        raise ValueError("invalid quantity")
    stock["available"] -= quantity
    return stock["available"]


@pytest.fixture
def stock():
    # Fresh mutable fixture per parameterized invocation.
    return {"available": 5}


@pytest.mark.parametrize("quantity,remaining", [(1, 4), (5, 0)])
def test_valid_boundary(stock, quantity, remaining):
    assert reserve(stock, quantity) == remaining
    assert stock["available"] == remaining


@pytest.mark.parametrize("quantity", [0, 6, 1.5, True])
def test_invalid_does_not_mutate(stock, quantity):
    with pytest.raises(ValueError, match="invalid quantity"):
        reserve(stock, quantity)
    assert stock["available"] == 5
