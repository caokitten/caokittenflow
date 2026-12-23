import {rmdirSync,mkdtempSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {adapters,parseMode} from './subscription.mjs';
import {run} from './flow.mjs';

const flow=JSON.parse(readFileSync(new URL('./workflows/plan-review.json',import.meta.url)));
try {
  const mode=parseMode('gemini',process.argv.slice(2));
  const dir=mkdtempSync(join(tmpdir(),'caokittenflow-'));
  const api=adapters(dir,mode==='run');
  await api.check();
  console.error('Subscription quota checks passed. Google overage setting needs separate confirmation.');
  if (mode==='check') { rmdirSync(dir); process.exit(0); }
  const request=readFileSync(0,'utf8').trim();
  if (!request || request.length>3000) throw Error('Request must be 1–3000 characters');
  const record=join(dir,'artifacts');
  mkdirSync(record);
  console.error(record);
  const final=await run(flow,{request},async step=>{
    const result=await api.invoke(step);
    writeFileSync(join(record,step.output+'.md'),result,{flag:'wx'});
    console.error(step.role,step.output,'OK');
    return result;
  });
  console.log(final);
} catch(e) {console.error(e.message); process.exitCode=1;}
