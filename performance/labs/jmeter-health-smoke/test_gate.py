import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from check_jtl import evaluate


class GateTest(unittest.TestCase):
    def setUp(self):
        self.rows = [
            {"label": "GET health", "responseCode": "200", "success": "true"}
            for _ in range(6)
        ]

    def test_healthy(self):
        self.assertTrue(evaluate(self.rows)[0])

    def test_rejects_failure_and_empty_or_extra_run(self):
        for change in [
            {"success": "false"},
            {"responseCode": "500"},
            {"label": "unexpected"},
        ]:
            with self.subTest(change=change):
                broken = [dict(row) for row in self.rows]
                broken[0].update(change)
                self.assertFalse(evaluate(broken)[0])
        self.assertFalse(evaluate([])[0])
        self.assertFalse(evaluate(self.rows + self.rows)[0])

    def test_jmx_is_bounded_and_loopback(self):
        root = ET.parse(Path(__file__).with_name("health.jmx")).getroot()
        values = {n.attrib.get("name"): n.text for n in root.iter("stringProp")}
        self.assertEqual(values["HTTPSampler.domain"], "127.0.0.1")
        self.assertEqual(values["HTTPSampler.port"], "3000")
        self.assertEqual(values["HTTPSampler.path"], "/health")
        self.assertEqual(
            int(values["ThreadGroup.num_threads"])
            * int(values["LoopController.loops"]),
            6,
        )


if __name__ == "__main__":
    unittest.main()
