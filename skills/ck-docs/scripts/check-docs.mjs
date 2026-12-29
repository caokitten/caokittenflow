import {execFileSync} from 'node:child_process';
import {readFileSync,lstatSync,realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {isAbsolute,parse,relative,resolve,sep} from 'node:path';
import {isFeedbackPath} from '../../../scripts/feedback-path.mjs';

const config='.ck/docs.json';
const defaults=JSON.parse(readFileSync(new URL('../../../profiles/documentation/default.json',import.meta.url)));
function git(...args){
  return execFileSync('git',args,{maxBuffer:64*1024*1024});
}
function decode(bytes){
  return new TextDecoder('utf-8',{fatal:true}).decode(bytes).replace(/\r\n?/g,'\n');
}
function matches(path,pattern){
  const escaped=pattern.replace(/[.+?^$(){}|[\]\\]/g,'\\$&');
  const regex=escaped.replace(/\*\*\/|\*\*|\*/g,s=>s==='**/'?'(?:.*/)?':s==='**'?'.*':'[^/]*');
  return new RegExp('^'+regex+'$','i').test(path);
}
function rules(custom){
  if(!custom || typeof custom!=='object' || Array.isArray(custom) ||
    Object.keys(custom).some(k=>!['limits','paths','exclude'].includes(k))) throw Error('Invalid '+config);
  const {limits={},paths={},exclude=[]}=custom;
  for(const map of [limits,paths]) if(!map||typeof map!=='object'||Array.isArray(map))throw Error('Invalid rule map');
  const budgets={...defaults.limits,...limits};
  for(const [name,pair] of Object.entries(budgets)){
    if(!Array.isArray(pair)||pair.length!==2||!pair.every(n=>Number.isSafeInteger(n)&&n>0)||pair[1]<pair[0])
      throw Error('Invalid [warning, limit] for '+name);
  }
  const table=[...Object.entries(paths),...Object.entries(defaults.paths)];
  for(const [pattern,type] of table) if(!pattern||typeof type!=='string'||!Object.hasOwn(budgets,type))throw Error('Unknown document type: '+type);
  if(!Array.isArray(exclude)||exclude.some(s=>typeof s!=='string'||!s))throw Error('Invalid exclude');
  return path=>{
    if(exclude.some(p=>matches(path,p))) return;
    const type=table.find(([p])=>matches(path,p))?.[1];
    if(type)return [type,...budgets[type]];
  };
}
function sourceRepo(){
  const source=fileURLToPath(new URL('../../../',import.meta.url));
  if(realpathSync.native(source)===realpathSync.native('.'))return true;
  const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^GIT_/i.test(k)));
  const common=cwd=>realpathSync.native(execFileSync('git',['rev-parse','--path-format=absolute','--git-common-dir'],
    {cwd,env,encoding:'utf8'}).trimEnd());
  return common(source)===common('.');
}
function main(args){
  const staged=args[0]==='--staged';
  const root=realpathSync.native(git('rev-parse','--show-toplevel').toString().trimEnd());
  const files=staged?[]:args.map(p=>resolve(p));
  process.chdir(root);
  if(staged && args.length!==1)throw Error('Use --staged alone');
  if(!staged&&!files.length)throw Error('Supply file paths or --staged');
  const index=new Map();
  if(staged){
    for(const entry of git('ls-files','--stage','-z').toString().split('\0').filter(Boolean)){
      const tab=entry.indexOf('\t');
      const [mode,oid,stage]=entry.slice(0,tab).split(' ');
      if(stage!=='0')throw Error('Unmerged index');
      index.set(entry.slice(tab+1),{mode,oid});
    }
  }
  function checkedPath(path,optional=false){
    if(!path||isAbsolute(path)||path.split('/').includes('..'))throw Error('Outside project: '+path);
    let current=root;
    for(const part of path.split('/')){
      current=resolve(current,part);
      const stat=lstatSync(current,{throwIfNoEntry:false});
      if(!stat && optional)return;
      if(stat?.isSymbolicLink())throw Error('Refuse linked path: '+path);
    }
    return current;
  }
  function worktreeName(file){
    if(process.platform!=='win32')return relative(root,file);
    const volume=parse(file).root;
    if(relative(parse(root).root,volume))throw Error('Outside project: '+file);
    const parts=file.slice(volume.length).split(sep);
    const depth=root.slice(parse(root).root.length).split(sep).filter(Boolean).length;
    const prefix=resolve(volume,...parts.splice(0,depth));
    if(realpathSync.native(prefix)!==root)throw Error('Outside project: '+file);
    // Expand only the existing, unlinked prefix. Selected files still pass
    // checkedPath before reading, even when reached by a short name.
    let parent=root, i=0;
    for(;i<parts.length;i++){
      const next=resolve(parent,parts[i]);
      const stat=lstatSync(next,{throwIfNoEntry:false});
      if(!stat||stat.isSymbolicLink())break;
      parent=next;
    }
    return relative(root,resolve(realpathSync.native(parent),...parts.slice(i))).split(sep).join('/');
  }
  function read(path,optional=false){
    if(staged){
      const item=index.get(path);
      if(!item && optional)return '{}';
      if(!item?.mode.startsWith('100'))throw Error('Expected regular staged file: '+path);
      return decode(git('cat-file','blob',item.oid));
    }
    const file=checkedPath(path,optional);
    return file?decode(readFileSync(file)):'{}';
  }
  if(staged && [...index.keys()].some(isFeedbackPath) && sourceRepo())
    throw Error('Private skill feedback must not be staged');
  const select=rules(JSON.parse(read(config,true)));
  const names=staged?git('diff','--cached','--no-renames','--name-only','--diff-filter=ACMT','-z').toString().split('\0').filter(Boolean)
    :files.map(worktreeName);
  for(const name of names){
    const rule=select(name);
    if(!rule)continue;
    const [type,warn,max]=rule;
    const count=Array.from(read(name)).length;
    const state=count>max?'ERROR':count>warn?'WARN':'OK';
    if(state==='ERROR')process.exitCode=1;
    console.log(state,JSON.stringify(name),type,count+'/'+max);
  }
}
try{main(process.argv.slice(2))}catch(e){console.error(e.message);process.exitCode=2}
