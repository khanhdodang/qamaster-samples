import http from 'k6/http';
import { check, sleep } from 'k6';
export const options = {
  scenarios: {
    closed: {
      executor: 'constant-vus',
      vus: 1,
      duration: '5s',
      exec: 'browse',
      gracefulStop: '1s',
    },
    open: {
      executor: 'constant-arrival-rate',
      rate: 2,
      timeUnit: '1s',
      duration: '5s',
      preAllocatedVUs: 2,
      maxVUs: 3,
      startTime: '7s',
      exec: 'detail',
      gracefulStop: '1s',
    },
  },
  thresholds: {
    checks: ['rate==1'],
    http_req_failed: ['rate==0'],
    dropped_iterations: ['count==0'],
  },
};
export function browse() {
  check(http.get('http://127.0.0.1:3000/products'), { 'browse 200': (r) => r.status === 200 });
  sleep(0.5);
}
export function detail() {
  check(http.get('http://127.0.0.1:3000/products/1'), { 'detail 200': (r) => r.status === 200 });
}
