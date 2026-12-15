import {test} from '../server';
import {expect} from '@playwright/test';
import {AuthClient} from '../src/auth';
test('Authentication fixture and token refresh',async({request,apiBase})=>{const auth=new AuthClient(apiBase,request);const first=await auth.login();expect(await auth.privateStatus()).toBe(200);const second=await auth.refresh();expect(second).not.toBe(first);expect(await auth.privateStatus()).toBe(200);});
