import {test} from '../server';
import {expect} from '@playwright/test';
import {ProductApi,type CreateProduct,type Product} from '../src/api';
test('Request and response TypeScript models',async({request,apiBase})=>{const input:CreateProduct={id:'2',name:'Pear'};const result:Product=await new ProductApi(apiBase,request).create(input);expect(result).toEqual(input);});
