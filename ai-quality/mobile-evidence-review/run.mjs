import { reviewMobile } from './review.mjs';
import { plan, evidence, mockClaims } from './fixture.mjs';
const report = reviewMobile(plan, evidence, mockClaims);
console.log(JSON.stringify(report, null, 2));
process.exitCode = report.recommendation === 'NARROW_EVIDENCE_COMPLETE' ? 0 : 1;
