import type {} from '@wdio/types';
import { browser } from '@wdio/globals';
import { existsSync, mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { executionConfig } from './src/config.ts';
const { app, ...target } = executionConfig(process.env);
if (app && !existsSync(app)) throw new Error('Build the demo app first');
mkdirSync('artifacts', { recursive: true });
export const config: WebdriverIO.Config = {
  runner: 'local',
  ...target,
  specs: ['./test/bookcart.e2e.ts'],
  framework: 'mocha',
  reporters: [
    'spec',
    ['junit', { outputDir: './artifacts' }],
    ['allure', { outputDir: './artifacts/allure-results', disableWebdriverStepsReporting: true }],
  ],
  logLevel: 'warn',
  waitforTimeout: 15000,
  connectionRetryCount: 0,
  connectionRetryTimeout: 30000,
  mochaOpts: { ui: 'bdd', timeout: 120000 },
  afterTest: async (_test, _context, { passed }) => {
    if (!passed) {
      try {
        await browser.saveScreenshot('./artifacts/failure-' + randomUUID() + '.png');
      } catch {
        console.warn('Session unavailable for failure screenshot');
      }
    }
  },
};
