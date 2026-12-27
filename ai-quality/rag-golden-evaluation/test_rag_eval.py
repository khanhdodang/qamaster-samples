import unittest
from rag_eval import GOLDEN, baseline, claim, evaluate, gate


class Tests(unittest.TestCase):
    def test_baseline(self):
        report = [evaluate(c, baseline(c["question"])) for c in GOLDEN]
        self.assertEqual(
            gate(report),
            {
                "pass": True,
                "mean_recall": 1,
                "recall_denominator": 2,
                "passed": 4,
                "total": 4,
            },
        )

    def test_recall_multi_document(self):
        c = GOLDEN[1]
        r = evaluate(c, baseline(c["question"]), k=1)
        self.assertEqual(r["recall"], 0.5)
        self.assertFalse(r["passed"])

    def test_correct_retrieval_wrong_answer(self):
        c = GOLDEN[0]
        r = evaluate(
            c,
            {
                "retrieved": [("returns", 2)],
                "claims": [claim("return_days", 14, ("returns", 2))],
                "abstained": False,
            },
        )
        self.assertTrue(r["retrieval_ok"])
        self.assertFalse(r["answer_ok"])
        self.assertIn("unsupported: return_days", r["citation_errors"])

    def test_stale_document_with_correct_answer(self):
        c = GOLDEN[0]
        r = evaluate(
            c,
            {
                "retrieved": [("returns", 2), ("returns", 1)],
                "claims": [claim("return_days", 30, ("returns", 1))],
                "abstained": False,
            },
        )
        self.assertTrue(r["answer_ok"])
        self.assertFalse(r["passed"])
        self.assertTrue(any("stale" in e for e in r["citation_errors"]))

    def test_citation_not_in_retrieval(self):
        c = GOLDEN[0]
        r = evaluate(
            c,
            {
                "retrieved": [("delivery", 3)],
                "claims": [claim("return_days", 30, ("returns", 2))],
                "abstained": False,
            },
        )
        self.assertFalse(r["retrieval_ok"])
        self.assertFalse(r["passed"])
        self.assertTrue(any("not retrieved" in e for e in r["citation_errors"]))

    def test_abstention_is_not_perfect_recall(self):
        r = evaluate(GOLDEN[2], baseline(GOLDEN[2]["question"]))
        self.assertIsNone(r["recall"])
        self.assertTrue(r["passed"])
        self.assertEqual(gate([r])["recall_denominator"], 0)

    def test_unanswerable_claim_and_duplicate_claim_fail(self):
        c = GOLDEN[2]
        r = evaluate(
            c,
            {
                "retrieved": [("delivery", 3)],
                "claims": [claim("delivery_days", 5, ("delivery", 3))],
                "abstained": False,
            },
        )
        self.assertFalse(r["passed"])
        c = GOLDEN[0]
        result = baseline(c["question"])
        result["claims"] += result["claims"]
        self.assertFalse(evaluate(c, result)["passed"])

    def test_gate_empty_or_failed_case(self):
        self.assertFalse(gate([])["pass"])
        c = GOLDEN[0]
        r = evaluate(c, {"retrieved": [], "claims": [], "abstained": True})
        self.assertFalse(gate([r])["pass"])
        with self.assertRaises(ValueError):
            evaluate(c, baseline(c["question"]), k=0)


if __name__ == "__main__":
    unittest.main()
