def checkout(q):
    if type(q) is int and 1 <= q <= 99:
        return {"status":201,"cents":q*199,"orders":1}
    return {"status":422,"cents":0,"orders":0}
for q, status, cents, orders in [(1,201,199,1),(99,201,19701,1),(0,422,0,0),(100,422,0,0),(1.5,422,0,0)]:
    assert checkout(q) == {"status":status,"cents":cents,"orders":orders}, f"quantity={q}"
print("PASS 906")
