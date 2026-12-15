import {test,expect} from '@playwright/test';
test('local semantic and visual baseline',async({page})=>{
 await page.setContent('<main style="width:240px;padding:16px;background:white;color:black"><h1>Checkout</h1><label>Email <input type="email"></label><button>Submit</button></main>');
 await expect(page.getByRole('heading',{name:'Checkout'})).toBeVisible();
 await page.getByRole('textbox',{name:'Email'}).focus();
 await page.keyboard.press('Tab');
 await expect(page.getByRole('button',{name:'Submit'})).toBeFocused();
 await expect(page.getByRole('main')).toHaveScreenshot('checkout.png',{animations:'disabled'});
});
