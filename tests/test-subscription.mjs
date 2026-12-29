import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseMode,cleanEnv,adapters,checkCodex,checkGemini} from '../adapters/agents/subscription.mjs';
import {run} from '../experiments/flow.mjs';
const flow=JSON.parse(readFileSync(new URL('../experiments/workflows/plan-review.json',import.meta.url)));
const quota=['Weekly','Five Hour'].map(k=>'Gemini Models\t'+k+' Limit Remaining\t59%\tdate').join('\n');
const q={limitId:'codex',planType:'plus',credits:{hasCredits:false,unlimited:false,balance:'0'},
  primary:{usedPercent:4},secondary:{usedPercent:40}};
const login='Logged in using ChatGPT';
const start={type:'turn.started'},end={type:'turn.completed'};
const message=text=>({type:'item.completed',item:{type:'agent_message',text}});
const stream=(...events)=>events.map(e=>JSON.stringify(e)).join('\n');
const calls=[];
async function mock(name,args,cwd,input){
  if(args[0]==='usage') return quota;
  if(args[0]==='login') return login;
  if(args[0]==='app-server') return q;
  calls.push(name);
  if(name==='codex'){
    assert.equal(args[args.indexOf('--sandbox')+1],'read-only');
    for(const feature of ['shell_tool','unified_exec','multi_agent','multi_agent_v2'])
      assert.equal(args[args.indexOf(feature)-1],'--disable');
    assert.ok(args.includes('web_search="disabled"'));
    assert.match(input,/initial-plan/);
    return stream({type:'thread.started'},start,message('review-notes'),end);
  }
  assert.ok(args.includes('--sandbox') && args.includes('--disable-slash-commands'));
  const deny=JSON.parse(args[args.indexOf('--settings')+1]).permissions.deny;
  for(const action of ['command','read_file','write_file','read_url','execute_url','download_url','mcp'])
    assert.ok(deny.includes(action+'(*)'),action);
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
const check='--check',confirm='--confirmed-google-overages-off';
for(const target of ['gemini','codex']){
  assert.equal(parseMode(target,[check]),'check');
  for(const args of [[confirm,check],[check,confirm],[check,check],[confirm,confirm],['--unknown']])
    assert.throws(()=>parseMode(target,args));
}
assert.throws(()=>parseMode('gemini',[]));
assert.throws(()=>parseMode('codex',[confirm]));
assert.equal(parseMode('gemini',[confirm]),'run');
assert.equal(parseMode('codex',[]),'run');
const unsafe=adapters('.',true,async(name,args)=>args[0]==='--mode'
  ? JSON.stringify({status:'SUCCESS',response:'ok',toolCalls:[{}]}) : mock(name,args));
await assert.rejects(unsafe.invoke({role:'planner'}),/Unexpected Gemini/);
for(const events of [
  [start,{type:'item.started',item:{type:'command_execution'}},message('ok'),end],
  [start,message('first'),end,start,message('partial')],
  [start,end,message('late')], [message('early'),end], [start,message('unfinished')],
  [start,message('ok'),end,end], [start,message('empty'),message(' '),end]
]){
  const api=adapters('.',false,async(name,args)=>args[0]==='exec'?stream(...events):mock(name,args));
  await assert.rejects(api.invoke({role:'reviewer'}),/Codex/);
}
checkGemini(quota.replaceAll('59%','20%'));
assert.throws(()=>checkGemini(quota.replace('59%','19%')));
for(const key of ['primary','secondary']){
  checkCodex(login,{...q,[key]:{usedPercent:80}});
  assert.throws(()=>checkCodex(login,{...q,[key]:{usedPercent:81}}));
}
for(const balance of ['1',[0],null,{},false])
  assert.throws(()=>checkCodex(login,{...q,credits:{...q.credits,balance}}));
console.log('OK: subscription guards, event boundaries and mocked agy -> codex -> agy');
