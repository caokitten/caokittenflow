import assert from 'node:assert/strict';
import {readFileSync,copyFileSync,writeFileSync,mkdtempSync,mkdirSync,rmSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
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
// Exercise the real CLI entry with a local stub, never a provider CLI.
const dir=mkdtempSync(join(tmpdir(),'ck-preflight-'));
try{
  mkdirSync(join(dir,'workflows'));
  for(const file of ['live.mjs','flow.mjs','workflows/plan-review.json'])
    copyFileSync(new URL('../experiments/'+file,import.meta.url),join(dir,file));
  writeFileSync(join(dir,'subscription.mjs'),`
    export const parseMode=()=> 'check';
    export const adapters=()=>({async check(){throw Error('mock quota failure')}});
  `);
  const r=spawnSync(process.execPath,['live.mjs','--check'],{
    cwd:dir,encoding:'utf8',env:{...process.env,TMP:dir,TEMP:dir,TMPDIR:dir}
  });
  assert.equal(r.status,1);
  assert.match(r.stderr,/mock quota failure/);
  assert.deepEqual(readdirSync(dir).filter(n=>n.startsWith('caokittenflow-')),[]);
}finally{rmSync(dir,{recursive:true,force:true});}
console.log('OK: sequence, handoff, resume, missing/out-of-order input, empty output');
