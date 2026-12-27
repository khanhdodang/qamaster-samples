import { BookCart } from '../src/bookcart.ts';
describe('BookCart native demo', () => {
  const cart = new BookCart();
  it('rejects invalid credentials, recovers and completes a single-item order', async () => {
    await cart.login('demo', 'wrong');
    await cart.expectError();
    await cart.login('demo', 'demo-password');
    await cart.expectHome();
    await cart.expectEmpty();
    await cart.expectCheckoutDisabled();
    await cart.add();
    await cart.add();
    await cart.checkout();
    await cart.expectEmpty();
    await cart.expectCheckoutDisabled();
    await cart.signOut();
  });
});

import { browser, $, expect } from '@wdio/globals';
import { addAttachment } from '@wdio/allure-reporter';
const native = (id: string) => $('~' + id);
describe('BookCart advanced capstone', () => {
  const cart = new BookCart();
  it('retains the cart across hybrid navigation, backgrounding and simulated network loss', async () => {
    await cart.login('demo', 'demo-password');
    await cart.add();
    try {
      await native('open-help').scrollIntoView();
      await native('open-help').click();
      try {
        await browser.switchContext({ title: 'BookCart Help' });
        await expect($('#bookcart-help-heading')).toHaveText('BookCart Help');
        addAttachment(
          'Hybrid help evidence',
          Buffer.from(await browser.takeScreenshot(), 'base64'),
          'image/png',
        );
      } finally {
        await browser.switchContext('NATIVE_APP');
      }
      await native('close-help').click();
      await browser.execute('mobile: backgroundApp', { seconds: 2 });
      await cart.expectHome();
      await expect(native('cart-count')).toHaveText('1');
      await native('toggle-network').click();
      try {
        await expect(native('network-status')).toHaveText('Offline (simulated)');
        await cart.expectCheckoutDisabled();
        await expect(native('cart-count')).toHaveText('1');
      } finally {
        await native('toggle-network').click();
      }
      await expect(native('network-status')).toHaveText('Online (simulated)');
      await cart.checkout();
      await cart.expectEmpty();
    } finally {
      await cart.signOut();
    }
  });
  it('requests native notification permission and handles denial without blocking checkout', async () => {
    await cart.login('demo', 'demo-password');
    await native('request-permission').scrollIntoView();
    await native('request-permission').click();
    // A fresh app installation is required for the initial permission prompt.
    if (browser.isAndroid) {
      const deny = $(
        '//*[@resource-id="com.android.permissioncontroller:id/permission_deny_button"]',
      );
      await deny.waitForDisplayed();
      await deny.click();
    } else {
      await browser.waitUntil(async () => {
        try {
          return !!(await browser.getAlertText());
        } catch {
          return false;
        }
      });
      await browser.dismissAlert();
    }
    await expect(native('permission-status')).toHaveText('Denied');
    await cart.add();
    await cart.checkout();
    await cart.signOut();
  });
});

import { execFileSync } from 'node:child_process';
describe('Optional Android emulator network interruption', () => {
  it('observes real connectivity loss and recovery on the explicitly selected emulator', async function () {
    if (process.env.MOBILE_REAL_NETWORK !== '1') this.skip();
    const udid = process.env.MOBILE_UDID;
    if (
      !browser.isAndroid ||
      (process.env.MOBILE_PROVIDER ?? 'local') !== 'local' ||
      process.env.MOBILE_DEVICES_JSON ||
      !udid ||
      !/^emulator-\d+$/.test(udid)
    )
      throw new Error('Only a single authorized local Android emulator supports this exercise');
    const adb = (...args: string[]) =>
      execFileSync('adb', ['-s', udid, ...args], { encoding: 'utf8', timeout: 10000 }).trim();
    if (adb('shell', 'settings', 'get', 'global', 'airplane_mode_on') !== '0')
      throw new Error('Start with airplane mode disabled');
    const cart = new BookCart();
    await cart.login('demo', 'demo-password');
    await cart.add();
    await expect(native('device-network-status')).toHaveText('Connected');
    try {
      adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'enable');
      await browser.waitUntil(
        async () => {
          await native('refresh-network').click();
          return (await native('device-network-status').getText()) === 'Disconnected';
        },
        { timeout: 20000 },
      );
      await expect(native('cart-count')).toHaveText('1');
    } finally {
      adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'disable');
    }
    await browser.waitUntil(
      async () => {
        await native('refresh-network').click();
        return (await native('device-network-status').getText()) === 'Connected';
      },
      { timeout: 30000 },
    );
    await cart.checkout();
    await cart.signOut();
  });
});
