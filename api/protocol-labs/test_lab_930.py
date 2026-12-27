import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location(
    "wsdl", Path(__file__).with_name("lab-930.py")
)
wsdl = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wsdl)


class TestContract(unittest.TestCase):
    def test_baseline(self):
        self.assertEqual(wsdl.check_contract(wsdl.WSDL), [])

    def test_prefix_rename_not_breaking(self):
        self.assertEqual(
            wsdl.check_contract(
                wsdl.WSDL.replace("xmlns:tns=", "xmlns:shop=").replace("tns:", "shop:")
            ),
            [],
        )

    def test_wrong_namespace_breaks(self):
        self.assertIn(
            "output message contract mismatch",
            wsdl.check_contract(
                wsdl.WSDL.replace('xmlns:tns="urn:bookstore"', 'xmlns:tns="urn:wrong"')
            ),
        )

    def test_local_namespace_shadowing(self):
        changed = wsdl.WSDL.replace("<w:output ", '<w:output xmlns:tns="urn:other" ')
        self.assertIn("output message contract mismatch", wsdl.check_contract(changed))

    def test_missing_operation(self):
        self.assertEqual(
            wsdl.check_contract(wsdl.WSDL.replace('name="GetOrder"', 'name="Lookup"')),
            ["GetOrder operation missing or ambiguous"],
        )

    def test_unknown_prefix(self):
        self.assertIn(
            "output message QName invalid",
            wsdl.check_contract(
                wsdl.WSDL.replace("tns:GetOrderResponse", "unbound:GetOrderResponse")
            ),
        )

    def test_missing_declaration_and_changed_message(self):
        self.assertIn(
            "GetOrderResponse declaration missing or ambiguous",
            wsdl.check_contract(
                wsdl.WSDL.replace('<w:message name="GetOrderResponse"/>', "")
            ),
        )
        self.assertIn(
            "output message contract mismatch",
            wsdl.check_contract(
                wsdl.WSDL.replace("tns:GetOrderResponse", "tns:NewResponse")
            ),
        )

    def test_duplicate_declaration(self):
        changed = wsdl.WSDL.replace(
            '<w:message name="GetOrderResponse"/>',
            '<w:message name="GetOrderResponse"/><w:message name="GetOrderResponse"/>',
        )
        self.assertIn(
            "GetOrderResponse declaration missing or ambiguous",
            wsdl.check_contract(changed),
        )

    def test_dtd_rejected(self):
        with self.assertRaises(ValueError):
            wsdl.check_contract("<!DOCTYPE definitions>" + wsdl.WSDL)


if __name__ == "__main__":
    unittest.main()
