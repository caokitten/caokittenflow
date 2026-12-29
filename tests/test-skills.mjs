import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {adapters} from '../adapters/agents/subscription.mjs';
const root=new URL('../',import.meta.url);
const names=readdirSync(new URL('skills/',root),{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name);
assert.ok(names.length);
assert.deepEqual(readdirSync(root).filter(n=>n.endsWith('.mjs')),[]);
for(const doc of ['README.md','README.zh-CN.md']){
  const readme=readFileSync(new URL(doc,root),'utf8');
  const entries=[...readme.matchAll(/^\| [^\n]*?\(skills\/([\w-]+)\/SKILL\.md\) \| \/([\w-]+) \| \$([\w-]+) \|/gm)];
  assert.deepEqual(entries.map(m=>m[1]).sort(),[...names].sort(),doc);
  for(const [,path,agy,codex] of entries){
    assert.equal(agy,path,doc);
    assert.equal(codex,path,doc);
  }
}
for (const name of names){
  assert.match(name,/^(?:cks|cks?-[a-z0-9]+(?:-[a-z0-9]+)*)$/);
  const file=new URL('../skills/'+name+'/SKILL.md',import.meta.url);
  const content=readFileSync(file,'utf8');
  assert.equal(content.match(/^name: (.+)$/m)?.[1],name);
  assert.match(content,/^description: \S/m);
}
let calls=[];
async function fake(name,args){
  calls.push(name+':'+args[0]);
  if(args[0]==='usage') return ['Weekly','Five Hour'].map(k=>'Gemini Models\t'+k+' Limit Remaining\t20%').join('\n');
  if(args[0]==='models') return 'gemini-4-neon-low\tGemini Neon (Low)';
  if(name==='agy') return [
    {event:'init',conversation_id:'a',init:{}},
    ...['user_input','agent_response'].map((step_type,step_index)=>({event:'step_update',
      step_update:{conversation_id:'a',step_type,step_index,state:'DONE'}})),
    {event:'result',result:{conversation_id:'a',num_turns:1,status:'SUCCESS',response:'ok'}}
  ].map(e=>JSON.stringify(e)).join('\n');
  throw Error('unexpected');
}
const review={role:'gemini-reviewer',inputs:'demo'};
await assert.rejects(adapters('.',false,fake).invoke(review),/Credits/);
assert.deepEqual(calls,[]);
assert.equal(await adapters('.',true,fake).invoke(review),'ok');
assert.deepEqual(calls,['agy:usage','agy:models','agy:--mode']);
await assert.rejects(adapters('.',true,async()=> 'unknown').invoke(review),/quota/);
await assert.rejects(adapters('.',true,fake).invoke({role:'unknown'}),/Unmapped/);
console.log('OK:',names.length,'skills, bilingual commands, reverse review, confirmation and fail-closed checks');
