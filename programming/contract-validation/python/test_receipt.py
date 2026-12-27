import unittest
from receipt import validate_receipt


class TestReceipt(unittest.TestCase):
    def setUp(self):
        self.items = [
            {"id": "a", "quantity": 2, "unit": 150},
            {"id": "b", "quantity": 1, "unit": 75},
        ]

    def test_exact_total(self):
        self.assertTrue(validate_receipt(self.items, 375))
        self.assertFalse(validate_receipt(self.items, 376))

    def test_duplicate_id(self):
        self.assertFalse(validate_receipt([self.items[0], self.items[0]], 600))

    def test_invalid_values(self):
        for quantity in (0, -1, True, 1.5):
            with self.subTest(quantity=quantity):
                self.assertFalse(
                    validate_receipt(
                        [{"id": "a", "quantity": quantity, "unit": 150}], 150
                    )
                )
        self.assertFalse(validate_receipt([{"id": "a", "quantity": 1, "unit": -1}], 0))
        self.assertFalse(validate_receipt([], 0))


if __name__ == "__main__":
    unittest.main()
