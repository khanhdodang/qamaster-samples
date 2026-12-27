import unittest
from checks import health_ready, products_ready


class CheckTest(unittest.TestCase):
    def test_health(self):
        self.assertTrue(health_ready(200, {"status": "ready"}))
        for status, body in [
            (503, {"status": "ready"}),
            (200, {"status": "not ready"}),
            (200, []),
            (200, None),
        ]:
            self.assertFalse(health_ready(status, body))

    def test_products(self):
        products = [{"id": str(i), "name": f"Product {i}"} for i in range(1, 4)]
        self.assertTrue(products_ready(200, products))
        self.assertFalse(products_ready(200, products[:2]))
        self.assertFalse(products_ready(500, products))
        self.assertFalse(products_ready(200, [products[0]] * 3))
        self.assertFalse(products_ready(200, [{"id": "1", "name": ""}, *products[1:]]))


if __name__ == "__main__":
    unittest.main()
