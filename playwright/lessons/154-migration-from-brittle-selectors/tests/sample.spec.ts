import {test,expect} from '@playwright/test';
for(const variant of ['original','redesigned'])test('semantic locator survives '+variant,async({page})=>{
 await page.setContent(variant==='original'?'<div class="old"><button>Save</button></div><output role="status"></output>':'<section><aside><button>Cancel</button></aside><article class="new"><button>Save</button></article></section><output role="status"></output>');
 await page.getByRole('button',{name:'Save',exact:true}).evaluate(el=>el.addEventListener('click',()=>document.querySelector('output')!.textContent='Saved'));
 await page.getByRole('button',{name:'Save',exact:true}).click();
 await expect(page.getByRole('status')).toHaveText('Saved');
});
