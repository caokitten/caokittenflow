import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {adapters} from '../adapters/agents/subscription.mjs';
const root=new URL('../',import.meta.url);
const readme=readFileSync(new URL('README.md',root),'utf8');
const names=readdirSync(new URL('skills/',root),{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name);
assert.ok(names.length);
assert.deepEqual(readdirSync(root).filter(n=>n.endsWith('.mjs')),[]);
for(const [,name] of readme.matchAll(/^\|[^\n]+?\| \/(cks?(?:-[\w-]+)?) \|/gm))
  assert.ok(names.includes(name),'Stale README entry: '+name);
for (const name of names){
  assert.match(name,/^(?:cks|cks?-[a-z0-9]+(?:-[a-z0-9]+)*)$/);
  assert.ok(readme.includes('| /'+name+' | $'+name+' |'),name+' missing in README');
  const file=new URL('../skills/'+name+'/SKILL.md',import.meta.url);
  const content=readFileSync(file,'utf8');
  assert.equal(content.match(/^name: (.+)$/m)?.[1],name);
  assert.match(content,/^description: \S/m);
  for(const [,link] of content.matchAll(/\]\((references\/[^)]+)\)/g))
    assert.ok(existsSync(new URL(link,file)),link);
}
let calls=[];
async function fake(name,args){
  calls.push(name+':'+args[0]);
  if(args[0]==='usage') return ['Weekly','Five Hour'].map(k=>'Gemini Models\t'+k+' Limit Remaining\t20%').join('\n');
  if(name==='agy') return JSON.stringify({status:'SUCCESS',response:'ok'});
  throw Error('unexpected');
}
const review={role:'gemini-reviewer',inputs:'demo'};
await assert.rejects(adapters('.',false,fake).invoke(review),/Credits/);
assert.deepEqual(calls,[]);
assert.equal(await adapters('.',true,fake).invoke(review),'ok');
assert.deepEqual(calls,['agy:usage','agy:--mode']);
await assert.rejects(adapters('.',true,async()=> 'unknown').invoke(review),/quota/);
await assert.rejects(adapters('.',true,fake).invoke({role:'unknown'}),/Unmapped/);
console.log('OK:',names.length,'skills, references, reverse review, confirmation and fail-closed checks');
