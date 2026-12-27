def probe(statuses):
    for status in statuses[:3]:
        if status == 200:
            return True
        if status != 503:
            return False
    return False


assert probe([503, 200])
assert not probe([403, 200])
assert not probe([503, 503, 503, 200])
print("PASS 897")
