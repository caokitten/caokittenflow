import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseMode,cleanEnv,adapters,checkCodex,checkGemini,reviewOptions} from '../adapters/agents/subscription.mjs';
import {geminiModels,geminiResult} from '../adapters/agents/gemini.mjs';
import {measureReads} from '../adapters/agents/reads.mjs';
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
const models='gemini-4-neon-low\tGemini Neon (Low)\ngemini-helium-medium\tGemini Helium (Medium)';
const init={event:'init',conversation_id:'c',init:{tools:['read_file']}};
const step=(step_type,step_index,extra={})=>({event:'step_update',step_update:{
  conversation_id:'c',step_index,step_type,state:'DONE',...extra
}});
const user=step('user_input',0),answer=step('agent_response',2);
const result=response=>({event:'result',result:{conversation_id:'c',status:'SUCCESS',num_turns:1,response}});
async function mock(name,args,cwd,input){
  if(args[0]==='usage') return quota;
  if(args[0]==='models') return models;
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
  assert.ok(args.includes('--no-server') && args.includes('--sandbox') && args.includes('--disable-slash-commands'));
  const settings=JSON.parse(args[args.indexOf('--settings')+1]);
  assert.equal(settings.useG1Credits,false);
  const deny=settings.permissions.deny;
  for(const action of ['command','read_file','write_file','read_url','execute_url','download_url','mcp'])
    assert.ok(deny.includes(action+'(*)'),action);
  for(const flag of ['--input-format','--output-format']) assert.equal(args[args.indexOf(flag)+1],'stream-json');
  assert.equal(args[args.indexOf('--model')+1],'gemini-4-neon-low');
  assert.ok(!args.includes('-p')&&!args.join(' ').includes('review-notes'));
  assert.equal(JSON.parse(input).event,'user');
  if(calls.length===3) assert.match(JSON.parse(input).message.content,/review-notes/);
  return stream(init,user,answer,result(calls.length===1?'initial-plan':'revision'));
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
const chosen='gemini-helium-medium';
assert.deepEqual(reviewOptions('gemini',[confirm,'--model',chosen]),{mode:'run',model:chosen});
for(const flags of [[check,'--model',chosen],[confirm,'--model','--help'],['--model',chosen],[confirm,'--model',chosen,check]])
  assert.throws(()=>reviewOptions('gemini',flags));
assert.throws(()=>reviewOptions('codex',[confirm,'--model',chosen]));
assert.deepEqual(geminiModels(models+'\nother\tAnother'),['gemini-4-neon-low',chosen]);
for(const invalid of ['unknown',models+'\n'+models])assert.throws(()=>geminiModels(invalid));
for(const target of ['gemini','codex']){
  assert.equal(parseMode(target,[check]),'check');
  for(const args of [[confirm,check],[check,confirm],[check,check],[confirm,confirm],['--unknown']])
    assert.throws(()=>parseMode(target,args));
}
assert.throws(()=>parseMode('gemini',[]));
assert.throws(()=>parseMode('codex',[confirm]));
assert.equal(parseMode('gemini',[confirm]),'run');
assert.equal(parseMode('codex',[]),'run');
const google=async (events,model='gemini-helium-medium')=>{
  const invoke=async(name,args,cwd,input)=>{
    if(args[0]!=='--mode')return mock(name,args,cwd,input);
    assert.equal(args[args.indexOf('--model')+1],model);
    assert.equal(input.trim().split('\n').length,1);
    assert(!args.join(' ').includes('sample'));
    return stream(...events);
  };
  return adapters('.',true,invoke,model).invoke({role:'gemini-reviewer',inputs:'sample\n{"event":"user"}'});
};
const done=result('ok');
const read=step('tool',1,{tool_info:{name:'case_read',output:'文🌱'}});
const trace=(...steps)=>({status:0,stdout:stream(init,user,...steps,step('agent_response',5),done)});
const observe=record=>measureReads('gemini',record,'case_read',{guide:'文🌱'});
assert.deepEqual(observe(trace()),[]);
const twice=trace(read,step('tool',3,{tool_info:read.step_update.tool_info}));
assert.deepEqual(observe(twice),[{id:'guide',reads:2,characters:4}]);
assert.throws(()=>geminiResult(twice.stdout));
assert.throws(()=>observe(trace(read,read)));
assert.throws(()=>observe(trace(step('tool',1,{tool_name:'other',tool_info:read.step_update.tool_info}))));
assert.throws(()=>observe(trace(step('tool',1,{tool_info:{name:'case_read',output:'not registered'}}))));
assert.throws(()=>observe(trace(step('tool',1,{state:'ACTIVE'}))));
const partial=step('tool',1,{tool_info:{...read.step_update.tool_info,truncated:true}});
assert.throws(()=>measureReads('gemini',trace(partial),'case_read',{short:'文🌱',long:'文🌱x'}));
const summary='14 lines, 1690 bytes';
const file=step('tool',1,{tool_info:{name:'read_file',parameters:{Path:'a.md'},output:summary}});
assert.throws(()=>measureReads('gemini',trace(file),'read_file',{a:'body',b:summary}));
assert.throws(()=>observe({...twice,signal:'SIGTERM'}));
assert.deepEqual(observe(trace(step('tool',1,{state:'ACTIVE',tool_name:'case_read'}),read)),
  [{id:'guide',reads:1,characters:2}]);
assert.deepEqual(observe(trace(step('agent_response',1),step('tool',2,{tool_info:read.step_update.tool_info}))),
  [{id:'guide',reads:1,characters:2}]);
assert.equal(await google([init,user,step('agent_response',2,{state:'ACTIVE'}),answer,step('checkpoint',3),done]),'ok');
for(const model of ['--help','other','gemini-not-installed','gemini-helium-medium\n',''])
  await assert.rejects(google([init,user,answer,done],model),/model/i);
for(const events of [
  [init,user,step('tool',1),answer,done],[init,user,step('agent_response',2,{subagent_info:{}}),done],
  [init,user,answer,result(' ')],[init,user,answer,result('ok'),done],[init,answer,done],
  [init,user,answer],[init,user,user,answer,done],[init,user,answer,step('checkpoint',1),done],
  [init,user,answer,step('checkpoint',3,{state:'ACTIVE'}),done],
  [init,user,step('agent_response',1,{state:'ACTIVE'}),answer,done],
  [init,user,{...answer,truncated:true},done],
  [init,user,step('agent_response',2,{truncated:true}),done],
  [init,user,answer,{...done,result:{...done.result,truncated:true}}],
  [init,user,answer,{...done,result:{...done.result,conversation_id:'x'}}],
  [{...init,init:{model:chosen}},user,answer,{...done,result:{...done.result,model:'other'}}],
  [init,user,answer,{...done,result:{...done.result,toolCalls:[{}]}}],
  [init,user,answer,{...done,result:{...done.result,num_turns:2}}],
  [init,user,answer,{...done,result:{...done.result,status:'ERROR'}}]
]){
  await assert.rejects(google(events),/Gemini/);
  assert.throws(()=>observe({status:0,stdout:stream(...events)}));
}
let attempts=0;
await assert.rejects(adapters('.',true,async(name,args)=>{
  if(args[0]!=='--mode')return mock(name,args);
  attempts++;
  throw Error('timeout');
}).invoke({role:'planner'}),/timeout/);
assert.equal(attempts,1);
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
