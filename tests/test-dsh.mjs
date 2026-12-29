import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dshExperiment,dshInterface,dshResult} from '../adapters/agents/dsh.mjs';
import {reviewOptions} from '../adapters/agents/subscription.mjs';
import {measureReads} from '../adapters/agents/reads.mjs';

// No provider executable, home profile, credential or network in this test.
const cli=fileURLToPath(new URL('../adapters/agents/review.mjs',import.meta.url));
const help='  task   `-`\r\n         reads stdin\r\n  --json  emit events\r\n  --session-id <id>  resume';
assert.match(dshInterface('0.2.0-rc.2',help),/Paid execution disabled/);
for(const invalid of [help.replace('--json','--json-log'),help.replace('--session-id','--session-id-file'),
  help.replace('reads stdin','no stdin support')])assert.throws(()=>dshInterface('0.2.0',invalid));
assert.deepEqual(reviewOptions('dsh',['--check']),{mode:'check'});
for(const args of [[],['--check','--budget','10'],['--confirmed-google-overages-off'],['--paid']]){
  const r=spawnSync(process.execPath,[cli,'dsh',...args],{
    input:'test',encoding:'utf8',env:{PATH:'',DEEPSEEK_API_KEY:'fake'}
  });
  assert.equal(r.status,1);
  assert.match(r.stderr,/DSH paid execution disabled/);
}
const phase=(phase,extra={})=>({type:'status',phase,turn:1,...extra});
const session={type:'session',sessionId:'a'},start=phase('turn_start');
const step=phase('step_start',{step:1}),answer={type:'text',text:'ok'};
const usage={inputTokens:8,outputTokens:2};
const done=phase('step_end',{step:1,usage}),end=phase('turn_end',{reason:{kind:'completed'}});
const final={type:'final',text:'ok'};
const reply=(...events)=>({status:0,stdout:events.map(e=>JSON.stringify(e)).join('\n')});
const ok=reply(session,start,step,{type:'thinking',text:'unused'},answer,done,end,final);
assert.deepEqual(dshResult(ok),{text:'ok',usage});
const read={type:'tool_call',tool:'case_read',callId:'r1'};
const delivery={type:'tool_result',callId:'r1',status:'completed',result:'文🌱'};
const trace=(...items)=>reply(session,start,step,...items,answer,done,end,final);
const observe=record=>measureReads('dsh',record,'case_read',{guide:'文🌱'});
assert.deepEqual(observe(ok),[]);
const twice=trace(read,delivery,{...read,callId:'r2'},{...delivery,callId:'r2'});
assert.deepEqual(observe(twice),[{id:'guide',reads:2,characters:4}]);
assert.throws(()=>dshResult(twice));
const followup=(...messages)=>reply(session,start,step,{...answer,text:'checking'},read,delivery,done,
  phase('step_start',{step:2}),...messages,phase('step_end',{step:2}),end,final);
assert.deepEqual(observe(followup({...answer,text:'o'},{...answer,text:'k'})),
  [{id:'guide',reads:1,characters:2}]);
for(const record of [trace(read),trace(delivery),trace(read,delivery,delivery),
  followup(),followup({...answer,text:'conflict'}),
  reply(session,start,step,read,delivery,done,end,final),
  reply(session,start,step,read,delivery,answer,done,end,{...final,text:'other'}),
  reply(session,start,step,read,delivery,answer,end,final),
  trace(read,{...delivery,truncated:true}),trace(read,{...delivery,status:'error'}),
  trace({...read,tool:'other'},delivery),{...twice,status:1}])assert.throws(()=>observe(record));
for(const bad of [
  {...ok,status:1},{...ok,stdout:'not JSON'},reply(session,start,final),
  reply(session,start,step,answer,done,phase('turn_end',{reason:{kind:'error'}}),final),
  reply(session,start,step,answer,done,end),reply(session,start,step,answer,done,end,final,final),
  reply(session,start,step,answer,done,end,{...final,text:'other'}),
  reply(session,start,step,answer,done,end,{...final,reason:{kind:'error'}}),
  reply(session,start,step,answer,{...done,step:2},end,final),
  reply(session,start,step,{...answer,truncated:true},done,end,final),
  ...['tool_call','tool_result','error','unknown'].map(type=>reply(session,start,step,{type},answer,done,end,final))
]){
  assert.throws(()=>dshResult(bad),/DSH/);
  assert.throws(()=>observe(bad));
}

const approval={authorized:true,experiment:'trial',model:'deepseek-flash',currency:'CNY',budgetMinor:10};
const calls=[];
const host={experiment:'trial',provider:'deepseek-official',model:'deepseek-flash',currency:'CNY',
  hardLimitMinor:10,isolated:true,retries:0,async runCapped(request){calls.push(request);return ok}};
for(const invalid of [null,{}, {...approval,authorized:'true'},...[-1,0,1.1,'10',Infinity,2**53].map(budgetMinor=>({...approval,budgetMinor}))])
  assert.throws(()=>dshExperiment(invalid,host),/budget/);
assert.throws(()=>dshExperiment(approval),/hard limit/);
for(const change of [{experiment:'other'},{model:'deepseek-pro'},{provider:'other'},{currency:'USD'},
  {hardLimitMinor:'10'},{hardLimitMinor:11},{isolated:false},{retries:1}]){
  assert.throws(()=>dshExperiment(approval,{...host,...change}),/hard limit/);
}
const run=dshExperiment(approval,host);
assert.throws(()=>dshExperiment({...approval},host),/already opened/);
for(const n of [0,-1,1.5,11,'1',NaN])await assert.rejects(run('test',n),/budget/);
assert.equal(calls.length,0);
const first=run('case',6);
await assert.rejects(run('conflict',1),/concurrency/);
assert.equal((await first).text,'ok');
await assert.rejects(run('over',5),/budget/);
await run('case',4);
await assert.rejects(run('over',1),/budget/);
assert.deepEqual(calls.map(c=>c.maxMinor),[6,4]);
assert.deepEqual(calls[0].args,['headless','--json','-']);
assert.equal(calls[0].input,'case');
const revoked={...approval,experiment:'revoked'};
const changed={...host,experiment:'revoked'};
const pending=dshExperiment(revoked,changed);
changed.hardLimitMinor=100;
await assert.rejects(pending('case',1),/stopped/);
changed.hardLimitMinor=10;
await assert.rejects(pending('case',1),/budget/);
assert.equal(calls.length,2);
for(const [experiment,fault] of Object.entries({
  timeout:null, truncated:reply(session), error:{...ok,error:{code:'ETIMEDOUT'}},
  timedOut:{...ok,timedOut:true}, signal:{...ok,signal:'SIGTERM'}, killed:{...ok,killed:true}
})){
  if(fault)assert.throws(()=>observe(fault));
  let requests=0;
  const invoke=dshExperiment({...approval,experiment},{...host,experiment,async runCapped(){
    requests++;
    if(!fault)throw Error('timeout');
    return fault;
  }});
  await assert.rejects(invoke('test',6),/stopped/);
  await assert.rejects(invoke('test',4),/budget/);
  assert.equal(requests,1);
}
console.log('OK: DSH disabled by default, isolated transport contract, cumulative cap and event boundaries');
