"""Functional gate for the six-request smoke. Standard Python only."""

import csv
import sys

EXPECTED_COUNT = 6


def evaluate(rows):
    if len(rows) != EXPECTED_COUNT:
        return False, f"Expected {EXPECTED_COUNT} samples, got {len(rows)}"
    if any(
        row.get("label") != "GET health"
        or row.get("responseCode") != "200"
        or row.get("success", "").lower() != "true"
        for row in rows
    ):
        return False, "One or more health samples failed"
    return True, "All six health samples passed"


def main(path):
    try:
        with open(path, newline="", encoding="utf-8-sig") as file:
            reader = csv.DictReader(file)
            if not {"label", "responseCode", "success"}.issubset(
                reader.fieldnames or []
            ):
                print("Missing JTL CSV columns", file=sys.stderr)
                return 1
            passed, message = evaluate(list(reader))
    except (OSError, csv.Error) as error:
        print(f"Could not read JTL: {error}", file=sys.stderr)
        return 1
    print(message)
    return 0 if passed else 1


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python3 check_jtl.py <results.jtl>", file=sys.stderr)
        sys.exit(2)
    sys.exit(main(sys.argv[1]))
