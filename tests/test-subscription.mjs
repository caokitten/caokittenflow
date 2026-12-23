import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cleanEnv,adapters,checkCodex,checkGemini} from '../skills/ck-cross-review/scripts/subscription.mjs';
import {run} from '../experiments/flow.mjs';
const flow=JSON.parse(readFileSync(new URL('../experiments/workflows/plan-review.json',import.meta.url)));
const quota=['Weekly','Five Hour'].map(k=>'Gemini Models\t'+k+' Limit Remaining\t59%\tdate').join('\n');
const q={limitId:'codex',planType:'plus',credits:{hasCredits:false,unlimited:false,balance:'0'},
  primary:{usedPercent:4},secondary:{usedPercent:40}};
const login='Logged in using ChatGPT';
const calls=[];
async function mock(name,args,cwd,input){
  if(args[0]==='usage') return quota;
  if(args[0]==='login') return login;
  if(args[0]==='app-server') return q;
  calls.push(name);
  if(name==='codex'){
    assert.match(input,/initial-plan/);
    return '{"type":"item.completed","item":{"type":"agent_message","text":"review-notes"}}\n{"type":"turn.completed"}';
  }
  if(calls.length===3) assert.match(args.at(-1),/review-notes/);
  return JSON.stringify({status:'SUCCESS',response:calls.length===1?'initial-plan':'revision'});
}
assert.deepEqual(cleanEnv({HOME:'x',GEMINI_API_KEY:'x',CODEX_API_KEY:'x',OPENAI_BASE_URL:'x'}),{HOME:'x'});
assert.throws(()=>checkGemini(quota.replace('59%','0%')));
assert.throws(()=>checkGemini(''));
assert.throws(()=>checkCodex(login,{...q,credits:{...q.credits,hasCredits:true}}));
assert.throws(()=>checkCodex('API key',q));
assert.throws(()=>checkCodex(login,{...q,primary:{usedPercent:98}}));
await assert.rejects(run(flow,{request:'test'},adapters('.',false,mock).invoke));
assert.equal(await run(flow,{request:'test'},adapters('.',true,mock).invoke),'revision');
assert.deepEqual(calls,['agy','codex','agy']);
console.log('OK: subscription guards and mocked agy -> codex -> agy');
