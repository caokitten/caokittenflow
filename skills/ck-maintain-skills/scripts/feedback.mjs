import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,realpathSync,lstatSync,mkdirSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(dirname(realpathSync(fileURLToPath(import.meta.url))),'../../..');
const env=Object.fromEntries(Object.entries(process.env).filter(([key])=>!/^GIT_/i.test(key)));
const git=(...args)=>execFileSync('git',args,{cwd:root,env,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trimEnd();
function candidate(){
  let data;
  try {data=JSON.parse(readFileSync(0,'utf8').replace(/^\uFEFF/,''));}
  catch {throw Error('Expected a sanitized JSON object');}
  if(!data || Object.keys(data).sort().join(',')!=='expected,observed,skill' ||
      typeof data.skill!=='string' || !/^(cks|cks?-[a-z0-9]+(?:-[a-z0-9]+)*)$/.test(data.skill) ||
      data.skill.length>64) throw Error('Invalid candidate fields');
  const clean=value=>{
    if(typeof value!=='string'||!value.trim()||value.length>300||
      /[\x00-\x1f\\/@]|https?:|(?:password|token|secret|api[_ -]?key)\s*[:=]|Bearer\s+|sk-[\w-]{15,}/i.test(value))
      throw Error('Remove identifiers, paths or sensitive material and shorten the summary');
    return value.trim().replace(/\s+/g,' ');
  };
  return {skill:data.skill,observed:clean(data.observed),expected:clean(data.expected)};
}
function save(){
  const item=candidate();
  const id=createHash('sha256').update(JSON.stringify(item)).digest('hex').slice(0,20);
  const rel='.ck/feedback/'+item.skill+'-'+id+'.json';
  if(realpathSync(git('rev-parse','--show-toplevel'))!==root ||
    !readFileSync(join(root,'AGENTS.md'),'utf8').includes('caokittenflow') ||
    git('ls-files','--','.ck/feedback') || git('check-ignore','--',rel)!==rel)
    throw Error('Private untracked storage not verified');
  for(const part of ['.ck','.ck/feedback']){
    const dir=join(root,part);
    if(!lstatSync(dir,{throwIfNoEntry:false})) mkdirSync(dir,{mode:0o700});
    const stat=lstatSync(dir);
    if(!stat.isDirectory()||stat.isSymbolicLink()||realpathSync(dir)!==dir)
      throw Error('Unsafe feedback directory');
  }
  const path=join(root,rel);
  try{
    writeFileSync(path,JSON.stringify({...item,recorded:new Date().toISOString()})+'\n',{flag:'wx',mode:0o600});
    console.log('Recorded',rel);
  }catch(e){
    if(e.code!=='EEXIST'||!lstatSync(path).isFile())throw e;
    console.log('Already recorded',rel);
  }
}
try{save()}catch(e){
  console.error('Feedback not saved. Check sanitized input, source checkout and ignored private directory.');
  process.exitCode=1;
}
