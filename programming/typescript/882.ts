import assert from 'node:assert/strict';
interface Client {
  status(id: string): string;
}
class Orders {
  constructor(privateClient: Client) {
    this.client = privateClient;
  }
  client: Client;
  paid(id: string) {
    return this.client.status(id) === 'PAID';
  }
}
const orders = new Orders({ status: (id) => (id === 'A' ? 'PAID' : 'PENDING') });
assert(orders.paid('A'));
assert(!orders.paid('B'));
console.log('PASS 882');
