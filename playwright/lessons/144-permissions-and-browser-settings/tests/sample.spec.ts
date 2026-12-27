import { test, expect } from '@playwright/test';
test('grant synthetic geolocation to one origin', async ({ context, page }) => {
  const origin = 'http://localhost:8765';
  await context.route(origin + '/**', (r) =>
    r.fulfill({ contentType: 'text/html', body: '<h1>Permission demo</h1>' }),
  );
  await context.setGeolocation({ latitude: 10.5, longitude: 106.5 });
  await context.grantPermissions(['geolocation'], { origin });
  try {
    await page.goto(origin);
    const coords = await page.evaluate(
      () =>
        new Promise<{ lat: number; lon: number }>((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(
            (p) => resolve({ lat: p.coords.latitude, lon: p.coords.longitude }),
            reject,
          ),
        ),
    );
    expect(coords).toEqual({ lat: 10.5, lon: 106.5 });
  } finally {
    await context.clearPermissions();
  }
});
