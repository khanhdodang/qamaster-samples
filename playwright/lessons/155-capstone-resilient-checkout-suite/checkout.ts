import type { Page } from '@playwright/test';
export class Checkout {
  constructor(private page: Page) {}
  async open() {
    await this.page.setContent(
      '<label>Email <input></label><label>Quantity <input type="number"></label><button>Place order</button><output role="status"></output><script>document.querySelector("button").onclick=()=>{const [e,q]=document.querySelectorAll("input");const n=Number(q.value);document.querySelector("output").textContent=!e.value?"Email required":!Number.isInteger(n)||n<1?"Invalid quantity":"Order accepted: "+n*15}</script>',
    );
  }
  async submit(email: string, quantity: number) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Quantity').fill(String(quantity));
    await this.page.getByRole('button', { name: 'Place order' }).click();
  }
  get status() {
    return this.page.getByRole('status');
  }
}
