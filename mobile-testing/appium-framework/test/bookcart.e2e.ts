import { BookCart } from '../src/bookcart.ts';
describe('BookCart native demo',()=>{
  const cart=new BookCart();
  it('rejects invalid credentials, recovers and completes a single-item order',async()=>{
    await cart.login('demo','wrong'); await cart.expectError();
    await cart.login('demo','demo-password'); await cart.expectHome();
    await cart.expectEmpty(); await cart.add(); await cart.checkout();
    await cart.expectEmpty(); await cart.signOut();
  });
});
