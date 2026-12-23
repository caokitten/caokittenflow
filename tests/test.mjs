import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {next,run} from '../experiments/flow.mjs';
const f = JSON.parse(readFileSync(new URL('../experiments/workflows/plan-review.json',import.meta.url)));
const calls = [];
const result = await run(f,{request:'设计插件'}, async s => {
  calls.push(s.role);
  if (s.output === 'final') assert.equal(s.inputs.review,'review');
  return s.output;
});
assert.equal(result,'final');
assert.deepEqual(calls,['planner','reviewer','planner']);
assert.equal(next(f,{request:'a',plan:'b'}).output,'review');
assert.throws(()=>next(f,{request:'a',review:'b'}));
assert.throws(()=>next(f,{}));
await assert.rejects(run(f,{request:'a'},async()=>''));
console.log('OK: sequence, handoff, resume, missing/out-of-order input, empty output');
