import { $, expect } from '@wdio/globals';
const byId = (id: string) => $('~' + id);
export class BookCart {
  async login(username: string, password: string) {
    await byId('username').waitForDisplayed();
    await byId('username').setValue(username);
    await byId('password').setValue(password);
    await byId('login').click();
  }
  async expectError() {
    await expect(byId('login-error')).toBeDisplayed();
  }
  async expectHome() {
    await expect(byId('home-title')).toBeDisplayed();
  }
  async add() {
    await byId('add-book').scrollIntoView();
    await byId('add-book').click();
    await expect(byId('cart-count')).toHaveText('1');
  }
  async checkout() {
    await byId('checkout').scrollIntoView();
    await byId('checkout').click();
    await expect(byId('order-confirmed')).toBeDisplayed();
  }
  async expectCheckoutDisabled() {
    await expect(byId('checkout')).toBeDisabled();
  }
  async expectEmpty() {
    await expect(byId('cart-count')).toHaveText('0');
  }
  async signOut() {
    await byId('sign-out').scrollIntoView();
    await byId('sign-out').click();
    await expect(byId('login')).toBeDisplayed();
  }
}
