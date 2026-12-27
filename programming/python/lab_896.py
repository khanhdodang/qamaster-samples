import asyncio

events = []


async def create():
    await asyncio.sleep(0)
    events.append("created")


async def main():
    await create()
    events.append("checked")
    assert events == ["created", "checked"]


asyncio.run(main())
print("PASS 896")
