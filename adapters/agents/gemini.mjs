import {parseEvents} from './events.mjs';

const settings=JSON.stringify({useG1Credits:false,permissions:{deny:[
  'command(*)','read_file(*)','write_file(*)','read_url(*)','execute_url(*)','download_url(*)','mcp(*)'
]}});

export const defaultModel='gemini-4-neon-low';

export function geminiModels(list){
  const ids=list.split(/\r?\n/).map(row=>row.split('\t'))
    .filter(([id,label])=>/^gemini-[a-z0-9.-]+$/.test(id)&&/^Gemini /.test(label))
    .map(([id])=>id);
  if(!ids.length||new Set(ids).size!==ids.length)throw Error('Unknown or ambiguous Gemini model list');
  return ids;
}

export function geminiRequest(model,prompt){
  return {
    args:['--mode','plan','--no-server','--sandbox','--disable-slash-commands','--settings',settings,'--model',model,
      '--input-format','stream-json','--output-format','stream-json','--print-timeout','120s'],
    input:JSON.stringify({event:'user',message:{content:prompt}})+'\n'
  };
}

export function geminiResult(lines,model){
  const {result}=geminiTurn(lines,model);
  return {text:result.response,usage:result.usage};
}

// Only an offline observer supplies a read tool. Live text turns allow no tools.
export function geminiTurn(lines,model,readTool){
  const fail=()=>{throw Error('Unexpected or incomplete Gemini turn')};
  const events=parseEvents('Gemini',lines);
  const start=events.shift(),end=events.pop(),id=start?.conversation_id,r=end?.result;
  if(start?.event!=='init'||!start.init||typeof id!=='string'||!id.trim()||
    end?.event!=='result'||r?.conversation_id!==id||r.status!=='SUCCESS'||r.num_turns!==1||
    typeof r.response!=='string'||!r.response.trim())fail();
  function unexpected(obj,allowed=[]){
    return obj.truncated||obj.error||Object.entries(obj).some(([k,v])=>
      !allowed.includes(k)&&/tool|command|action|subagent/i.test(k)&&
      (Array.isArray(v)?v.length:v&&v!=='0'));
  }
  if(unexpected(r)||unexpected(start)||unexpected(start.init,['tools'])||unexpected(end))fail();
  const expected=model??start.init.model??r.model;
  if([start.init.model,r.model].some(m=>m!==undefined&&m!==expected))fail();
  const outputs=[];
  let index=-1,active,previous;
  for(const e of events){
    const s=e.step_update;
    if(e.event!=='step_update'||s?.conversation_id!==id||unexpected(e))fail();
    const {step_index:i,step_type:type,state,tool_info:info}=s;
    if(previous==='checkpoint'||!Number.isSafeInteger(i)||(active?i!==index||active!==type:i<=index)||
      !['ACTIVE','DONE'].includes(state))fail();
    index=i;
    active=state==='ACTIVE'?type:null;
    if(type==='tool'&&readTool){
      if(!previous||unexpected(s,['tool_name','tool_info'])||
        (s.tool_name&&s.tool_name!==readTool)||(info?.name&&info.name!==readTool)||
        info?.error||info?.truncated)fail();
      if(!active){
        // agy can emit a size summary even when the read succeeds.
        if(info?.name!==readTool||/^\s*[\d,]+ lines?,\s*[\d,]+ bytes?\s*$/i.test(info.output))fail();
        outputs.push(info.output);
      }
    } else {
      const next=!previous?'user_input':previous==='agent_response'?'checkpoint':'agent_response';
      if(unexpected(s)||type!==next)fail();
    }
    if(!active)previous=type;
  }
  if(active||!['agent_response','checkpoint'].includes(previous))fail();
  return {result:r,outputs};
}
