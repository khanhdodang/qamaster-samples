import http from 'k6/http';
import { check, sleep } from 'k6';
const base = 'http://127.0.0.1:3000';
export const options = {
  vus: 1,
  iterations: 5,
  thresholds: {
    checks: ['rate==1'],
    http_req_failed: ['rate==0'],
    http_req_duration: ['p(95)<500'],
  },
};
export default function () {
  const r = http.get(base + '/products');
  check(r, {
    'status 200': (x) => x.status === 200,
    'three products': (x) => {
      try {
        return x.json().length === 3;
      } catch {
        return false;
      }
    },
  });
  sleep(0.2);
}
