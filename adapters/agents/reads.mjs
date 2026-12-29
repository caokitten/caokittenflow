import {succeeded} from './events.mjs';
import {geminiTurn} from './gemini.mjs';
import {dshTurn} from './dsh.mjs';

// A read request or a size summary cannot prove delivery of a fixture.
export function measureReads(host,reply,tool,fixtures){
  const fail=()=>{throw Error('Incomplete or ambiguous read evidence')};
  if(!succeeded(reply)||typeof tool!=='string'||!tool.trim())fail();
  const bodies=new Map(),counts=new Map();
  for(const [id,body] of Object.entries(fixtures)){
    if(!body||typeof body!=='string'||bodies.has(body))fail();
    bodies.set(body,id);
  }
  let outputs;
  try {
    if(host==='gemini')outputs=geminiTurn(reply.stdout,undefined,tool).outputs;
    else if(host==='dsh')outputs=dshTurn(reply,tool).outputs;
    else fail();
  } catch { fail(); }
  for(const text of outputs){
    if(!bodies.has(text))fail();
    const id=bodies.get(text);
    counts.set(id,(counts.get(id)??0)+1);
  }
  return [...counts].map(([id,reads])=>({id,reads,characters:reads*[...fixtures[id]].length}));
}
