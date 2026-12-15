import {test} from '../server';
import {expect} from '@playwright/test';

test('APIRequestContext lifecycle and isolation',async({playwright,apiBase})=>{const a=await playwright.request.newContext({baseURL:apiBase});const b=await playwright.request.newContext({baseURL:apiBase});try{await a.post('/products',{data:{id:'2',name:'Pear'}});expect(await (await a.get('/products')).json()).toHaveLength(2);expect(await (await b.get('/products')).json()).toHaveLength(2);const isolated=await playwright.request.newContext({baseURL:apiBase,storageState:{cookies:[],origins:[]}});try{expect(await (await isolated.get('/products')).status()).toBe(200);}finally{await isolated.dispose();}}finally{await a.dispose();await b.dispose();}});
