import type { Page } from '@playwright/test';
export class Checkout {
  constructor(private page: Page) {}
  async open() {
    await this.page.setContent(
      '<label>Quantity<input type="number"></label><label>Price<input type="number"></label><button>Calculate</button><output role="status"></output><script>document.querySelector("button").onclick=()=>{const [q,p]=document.querySelectorAll("input");document.querySelector("output").textContent=String(Number(q.value)*Number(p.value))}</script>',
    );
  }
  async enter(q: number, p: number) {
    await this.page.getByLabel('Quantity').fill(String(q));
    await this.page.getByLabel('Price').fill(String(p));
    await this.page.getByRole('button', { name: 'Calculate' }).click();
  }
  get total() {
    return this.page.getByRole('status');
  }
}
