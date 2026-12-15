import {test,expect} from '@playwright/test';
import {randomUUID} from 'node:crypto';
const accounts=new Map<string,string>();
const accountTest=test.extend<{account:{id:string;email:string}}>({account:async({},use)=>{
 const id=randomUUID(),email=id+'@example.invalid';accounts.set(id,email);
 try{await use({id,email});}finally{accounts.delete(id);}
}});
accountTest('isolated synthetic account',async({account})=>{expect(accounts.get(account.id)).toBe(account.email);expect(account.email).toMatch(/@example\.invalid$/);});
accountTest.afterEach(()=>expect(accounts.size).toBe(0));
