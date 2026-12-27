import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('upload synthetic text and verify downloaded bytes', async ({ page }) => {
  await page.setContent(`<label>Choose file <input type="file"></label>
    <output role="status"></output><a download="report.txt">Download report</a>
    <script>
      document.querySelector('input').onchange = async e => {
        const file = e.target.files[0];
        document.querySelector('output').textContent = file.name + ': ' + await file.text();
      };
      document.querySelector('a').href = URL.createObjectURL(new Blob(['sample report'], {type:'text/plain'}));
    </script>`);
  await page.getByLabel('Choose file').setInputFiles({
    name: 'fixture.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('synthetic data'),
  });
  await expect(page.getByRole('status')).toHaveText('fixture.txt: synthetic data');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Download report' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('report.txt');
  const path = test.info().outputPath('report.txt');
  await download.saveAs(path);
  expect(await readFile(path, 'utf8')).toBe('sample report');
});
