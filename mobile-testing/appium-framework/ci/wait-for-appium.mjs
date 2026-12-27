const port = Number(process.env.APPIUM_PORT ?? '4723');
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Invalid Appium port');
const end = Date.now() + 60_000;
let ready = false;
while (Date.now() < end) {
  try {
    const r = await fetch('http://127.0.0.1:' + port + '/status', {
      signal: AbortSignal.timeout(2000),
    });
    if (r.ok && (await r.json()).value?.ready === true) {
      ready = true;
      break;
    }
  } catch {}
  await new Promise((resolve) => setTimeout(resolve, 1000));
}
if (!ready) throw new Error('Appium did not report readiness within 60 seconds');
