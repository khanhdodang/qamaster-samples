import {test,expect} from '@playwright/test';
test('Boundary and equivalence partitions',async({request})=>{const url='http://127.0.0.1:8765';for(const [price,status] of [[-0.01,400],[0,201],[0.01,201],[999999,201],[1000000,400]] as const){const r=await request.post(url+'/products',{data:{id:'b'+String(price),name:'Boundary',price}});expect(r.status()).toBe(status);}});
