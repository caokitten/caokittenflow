import {spawnSync} from 'node:child_process';
import {mkdtempSync,realpathSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {parseEvents,succeeded} from './events.mjs';

// Only fixed, task-free probes can reach a local CLI. Even --help rewrites the profile.
export function checkDsh(){
  const dir=mkdtempSync(join(realpathSync.native(tmpdir()),'ck-dsh-'));
  try { return probeDsh(dir); }
  finally {
    if(realpathSync.native(dir)!==dir)throw Error('DSH scratch path changed');
    rmSync(dir,{recursive:true,force:true});
  }
}

function probeDsh(dir){
  const env={DSH_HOME:dir,HOME:dir,USERPROFILE:dir,TEMP:dir,TMP:dir,TMPDIR:dir,
    APPDATA:join(dir,'roaming'),LOCALAPPDATA:join(dir,'local'),XDG_CONFIG_HOME:join(dir,'config'),
    XDG_CACHE_HOME:join(dir,'cache'),XDG_DATA_HOME:join(dir,'data')};
  for(const [k,v] of Object.entries(process.env))
    if(/^(path|pathext|systemroot|windir|comspec|lang)$/i.test(k))env[k]=v;
  function probe(args){
    // Windows Desktop ships dsh.cmd. No input, user arguments or paths enter this command.
    const win=process.platform==='win32';
    const command=win?join(process.env.SystemRoot,'System32','cmd.exe'):'dsh';
    const flags=win?['/d','/s','/c','dsh '+args.join(' ')]:args;
    const r=spawnSync(command,flags,{cwd:dir,env,windowsHide:true,encoding:'utf8',
      stdio:['ignore','pipe','pipe'],timeout:30000});
    if(!succeeded(r))throw Error('DSH offline probe failed: '+(r.error?.code??r.status));
    return r.stdout.trim();
  }
  return dshInterface(probe(['--version']),probe(['headless','--help']));
}

export function dshInterface(version,help){
  if(!/^\d+\.\d+\.\d+[\w.-]*$/.test(version)||!/^\s*--json(?:\s|$)/m.test(help)||
    !/^\s*--session-id\s+<id>(?:\s|$)/m.test(help)||!/`-`\s+reads stdin\b/i.test(help))
    throw Error('Unknown DSH headless interface');
  return 'DSH '+version+' headless flags detected. Paid execution disabled.';
}

export function dshResult(reply){
  const {text,usage}=dshTurn(reply);
  return {text,usage};
}

// A final event alone is also emitted on failed turns. Only the last step answers the user.
export function dshTurn(reply,readTool){
  const fail=()=>{throw Error('Unexpected or incomplete DSH turn')};
  if(!succeeded(reply))fail();
  const events=parseEvents('DSH',reply.stdout);
  const session=events.shift(),start=events.shift(),final=events.pop(),end=events.pop();
  const is=(e,phase)=>e?.type==='status'&&e.phase===phase&&e.turn===1;
  if(session?.type!=='session'||typeof session.sessionId!=='string'||!session.sessionId.trim()||
    !is(start,'turn_start')||!is(end,'turn_end')||end.reason?.kind!=='completed'||
    final?.type!=='final'||(final.reason!==undefined&&final.reason?.kind!=='completed')||
    typeof final.text!=='string'||!final.text.trim())fail();
  const outputs=[],pending=new Set(),seen=new Set();
  let step=0,active=false,text='',usage;
  for(const e of events){
    if(!active){
      if(!is(e,'step_start')||e.step!==step+1||(step&&!readTool))fail();
      step++;
      active=true;
      text='';
    } else if(is(e,'step_end')){
      if(e.step!==step||pending.size)fail();
      usage=e.usage;
      active=false;
    } else if(e.type==='text'||e.type==='thinking'){
      if(typeof e.text!=='string')fail();
      if(e.type==='text')text+=e.text;
    } else if(readTool&&e.type==='tool_call'){
      if(typeof e.callId!=='string'||!e.callId.trim()||seen.has(e.callId)||e.tool!==readTool)fail();
      seen.add(e.callId);
      pending.add(e.callId);
    } else if(readTool&&e.type==='tool_result'){
      if(!pending.delete(e.callId)||e.status!=='completed')fail();
      outputs.push(e.result);
    } else fail();
  }
  if(!step||active||text!==final.text)fail();
  return {text,usage,outputs};
}

// Only a trusted host can supply a single-use, externally capped transport.
// No paid transport is installed. Reserve worst-case amounts; never refund on uncertainty.
const opened=new Set();
export function dshExperiment(approval,host){
  const {experiment,model,currency,budgetMinor}=approval??{};
  const positive=n=>Number.isSafeInteger(n)&&n>0;
  if(approval?.authorized!==true||typeof experiment!=='string'||!experiment.trim()||experiment.trim()!==experiment||
    typeof model!=='string'||!/^deepseek-[a-z0-9.-]+$/.test(model)||
    !['CNY','USD'].includes(currency)||!positive(budgetMinor))throw Error('DSH requires one approved experiment budget');
  const run=host?.runCapped;
  const valid=()=>approval.authorized===true&&approval.experiment===experiment&&approval.model===model&&
    approval.currency===currency&&approval.budgetMinor===budgetMinor&&host?.experiment===experiment&&
    host.provider==='deepseek-official'&&host.isolated===true&&host.retries===0&&host.model===model&&
    host.currency===currency&&host.hardLimitMinor===budgetMinor&&typeof run==='function'&&host.runCapped===run;
  if(!valid())throw Error('No matching DSH hard limit');
  if(opened.has(experiment))throw Error('DSH experiment already opened');
  opened.add(experiment);
  let remaining=budgetMinor,busy=false;
  return async (input,maxMinor)=>{
    if(busy||!positive(maxMinor)||maxMinor>remaining)throw Error('DSH budget or concurrency limit');
    if(typeof input!=='string'||!input.trim()||input.length>12000)throw Error('Invalid DSH task');
    busy=true;
    remaining-=maxMinor;
    try {
      if(!valid())throw Error();
      const reply=await run.call(host,{experiment,model,currency,maxMinor,
        args:['headless','--json','-'],input});
      return dshResult(reply);
    } catch {
      remaining=0;
      throw Error('DSH experiment stopped');
    } finally { busy=false; }
  };
}
