import unittest


def checkout(q):
    if type(q) is int and 1 <= q <= 99:
        return {"status": 201, "cents": q * 199, "orders": 1}
    return {"status": 422, "cents": 0, "orders": 0}


class CheckoutTests(unittest.TestCase):
    def test_valid_quantities(self):
        for q, cents in [(1, 199), (2, 398), (99, 19701)]:
            with self.subTest(q=q):
                self.assertEqual(
                    checkout(q), {"status": 201, "cents": cents, "orders": 1}
                )

    def test_invalid_quantities(self):
        for q in [-1, 0, 100, True, False, 1.0, 1.5, "2", None, []]:
            with self.subTest(q=q):
                self.assertEqual(checkout(q), {"status": 422, "cents": 0, "orders": 0})


if __name__ == "__main__":
    unittest.main(verbosity=2)
