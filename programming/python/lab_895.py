from collections import Counter

actual = ["B", "A"]
expected = ["A", "B"]
assert Counter(actual) == Counter(expected)
assert actual == ["B", "A"]
assert Counter(["A", "A", "B"]) != Counter(expected)
print("PASS 895")
