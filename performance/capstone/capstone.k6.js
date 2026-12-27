import http from 'k6/http';
import { check, sleep } from 'k6';
const mix = JSON.parse(open('./workload.json'));
const full = __ENV.CAPSTONE_FULL === 'AUTHORIZED_LOCAL';
const thresholds = { checks: ['rate>0.99'], http_req_failed: ['rate<=0.01'] };
for (const row of mix) {
  thresholds['http_req_duration{transaction:' + row.name + '}'] = ['p(95)<=' + row.p95];
  thresholds['http_req_failed{transaction:' + row.name + '}'] = ['rate<=0.01'];
}
export const options = full
  ? {
      stages: [
        { duration: '5m', target: 1000 },
        { duration: '20m', target: 1000 },
        { duration: '2m', target: 0 },
      ],
      thresholds,
    }
  : { vus: 5, duration: '20s', thresholds };
export default function () {
  let n = Math.random() * 100;
  const row = mix.find((item) => (n -= item.weight) < 0);
  const r = http.get('http://127.0.0.1:3001/' + row.name, {
    redirects: 0,
    tags: { transaction: row.name },
  });
  check(r, {
    'synthetic transaction': (res) => {
      try {
        return (
          res.status === 200 &&
          res.json('transaction') === row.name &&
          res.json('synthetic') === true
        );
      } catch {
        return false;
      }
    },
  });
  sleep(3);
}
