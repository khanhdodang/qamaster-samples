import { test, expect } from '@playwright/test';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
test('save and clean a synthetic download', async ({ page }) => {
  const dir = await mkdtemp(join(tmpdir(), 'qa-download-'));
  try {
    await page.setContent(
      '<a download="report.txt">Export</a><script>document.querySelector("a").href=URL.createObjectURL(new Blob(["demo report"],{type:"text/plain"}))</script>',
    );
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('link').click(),
    ]);
    expect(download.suggestedFilename()).toBe('report.txt');
    const path = join(dir, 'report.txt');
    await download.saveAs(path);
    expect(await readFile(path, 'utf8')).toBe('demo report');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
