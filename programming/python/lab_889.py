import argparse

p = argparse.ArgumentParser()
p.add_argument("expected", type=int, nargs="?", default=200)
args = p.parse_args()
assert 100 <= args.expected <= 599
assert args.expected == 200
print("PASS 889")
