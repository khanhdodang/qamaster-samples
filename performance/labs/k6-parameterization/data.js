import http from 'k6/http';
import { check } from 'k6';
import { SharedArray } from 'k6/data';
import exec from 'k6/execution';
const products = new SharedArray('products', () => JSON.parse(open('./products.json')));
export const options = {
  scenarios: { data: { executor: 'shared-iterations', vus: 2, iterations: 6, maxDuration: '10s' } },
  thresholds: { checks: ['rate==1'], http_req_failed: ['rate==0'] },
};
export default function () {
  const row = products[exec.scenario.iterationInTest % products.length];
  const r = http.get('http://127.0.0.1:3000/products/' + encodeURIComponent(row.id));
  check(r, {
    'status 200': (x) => x.status === 200,
    'expected name': (x) => {
      try {
        return x.json('name') === row.name;
      } catch {
        return false;
      }
    },
  });
}
