"""Deterministic RAG evaluation for fictional BookCart policies; no provider or network."""

from statistics import mean

DOCS = {
    ("returns", 2): {"return_days": 30},
    ("delivery", 3): {"delivery_days": 5},
    ("returns", 1): {"return_days": 14},  # stale but intentionally present
}
CURRENT = {"returns": 2, "delivery": 3}
GOLDEN = [
    {
        "id": "G1",
        "question": "What is the return window?",
        "refs": {("returns", 2)},
        "facts": {"return_days": 30},
        "abstain": False,
    },
    {
        "id": "G2",
        "question": "Delivery time and return window?",
        "refs": {("delivery", 3), ("returns", 2)},
        "facts": {"delivery_days": 5, "return_days": 30},
        "abstain": False,
    },
    {
        "id": "G3",
        "question": "Do you deliver to the moon?",
        "refs": set(),
        "facts": {},
        "abstain": True,
    },
    {
        "id": "G4",
        "question": "How long does it take?",
        "refs": set(),
        "facts": {},
        "abstain": True,
    },
]


def evaluate(case, result, k=2):
    if k < 1:
        raise ValueError("k must be positive")
    retrieved = result["retrieved"][:k]
    expected = case["refs"]
    recall = len(expected & set(retrieved)) / len(expected) if expected else None
    retrieval_ok = recall is None or recall == 1
    answer = result["claims"]
    abstention_ok = result["abstained"] == case["abstain"]
    actual = {}
    citation_errors = []
    for claim in answer:
        key, value, ref = claim["key"], claim["value"], claim["ref"]
        if key in actual:
            citation_errors.append(f"duplicate claim: {key}")
        actual[key] = value
        if ref not in retrieved:
            citation_errors.append(f"not retrieved: {ref}")
        if ref not in DOCS or CURRENT.get(ref[0]) != ref[1]:
            citation_errors.append(f"unknown or stale: {ref}")
        elif key not in DOCS[ref] or DOCS[ref][key] != value:
            citation_errors.append(f"unsupported: {key}")
    # Exact allowed structured claims: extra claims are not silently ignored.
    answer_ok = actual == case["facts"]
    if result["abstained"] and answer:
        abstention_ok = False
    return {
        "id": case["id"],
        "recall": recall,
        "retrieval_ok": retrieval_ok,
        "answer_ok": answer_ok,
        "abstention_ok": abstention_ok,
        "citation_errors": citation_errors,
        "passed": retrieval_ok and answer_ok and abstention_ok and not citation_errors,
    }


def gate(results):
    if not results:
        return {
            "pass": False,
            "mean_recall": None,
            "recall_denominator": 0,
            "passed": 0,
            "total": 0,
        }
    recalls = [r["recall"] for r in results if r["recall"] is not None]
    passed = sum(r["passed"] for r in results)
    return {
        "pass": passed == len(results),
        "mean_recall": mean(recalls) if recalls else None,
        "recall_denominator": len(recalls),
        "passed": passed,
        "total": len(results),
    }


def claim(key, value, ref):
    return {"key": key, "value": value, "ref": ref}


def baseline(question):
    # Mock retrieval/generation behavior; does not receive the golden label.
    q = question.lower()
    if "moon" in q or "how long does it take" in q:
        return {"retrieved": [("delivery", 3)], "claims": [], "abstained": True}
    retrieved = []
    claims = []
    if "delivery" in q:
        retrieved.append(("delivery", 3))
        claims.append(claim("delivery_days", 5, ("delivery", 3)))
    if "return" in q:
        retrieved.append(("returns", 2))
        claims.append(claim("return_days", 30, ("returns", 2)))
    return {"retrieved": retrieved, "claims": claims, "abstained": not claims}


if __name__ == "__main__":
    report = [evaluate(case, baseline(case["question"])) for case in GOLDEN]
    print(gate(report))
    raise SystemExit(0 if gate(report)["pass"] else 1)
