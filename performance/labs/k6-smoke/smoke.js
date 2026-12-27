import http from 'k6/http';
import { check, sleep } from 'k6';
const base = 'http://127.0.0.1:3000';
export const options = {
  vus: 1,
  duration: '10s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
    http_req_duration: ['p(95)<500'],
  },
};
export default function () {
  const r = http.get(base + '/health');
  check(r, { 'status 200': (x) => x.status === 200 });
  sleep(1);
}
