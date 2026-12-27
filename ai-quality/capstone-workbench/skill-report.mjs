import { runSkillLibrary } from './skill-library.mjs';
const r = runSkillLibrary();
console.log(JSON.stringify(r, null, 2));
process.exitCode = r.recommendation === 'HOLD' ? 1 : 0;
