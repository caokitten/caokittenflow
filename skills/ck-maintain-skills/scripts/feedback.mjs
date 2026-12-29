import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,realpathSync,lstatSync,mkdirSync,writeFileSync} from 'node:fs';
import {dirname,join,relative,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {isFeedbackPath} from '../../../scripts/feedback-path.mjs';

const root=resolve(dirname(realpathSync.native(fileURLToPath(import.meta.url))),'../../..');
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
function privateStore(dir){
  if(process.platform!=='win32'){
    if(!lstatSync(dir,{throwIfNoEntry:false})) mkdirSync(dir,{mode:0o700});
    const stat=lstatSync(dir);
    if(stat.uid!==process.getuid() || (stat.mode & 0o077)) throw Error('Shared feedback directory');
    return;
  }
  // Restrict only a newly created store. Never rewrite existing permissions.
  execFileSync(join(process.env.SystemRoot,'System32','WindowsPowerShell','v1.0','powershell.exe'),
    ['-NoProfile','-NonInteractive','-Command',`
      $ErrorActionPreference='Stop'
      $sid=[Security.Principal.WindowsIdentity]::GetCurrent().User
      $dir=$env:CK_PRIVATE_DIR
      if(-not [IO.Directory]::Exists($dir)){
        $acl=[Security.AccessControl.DirectorySecurity]::new()
        $acl.SetAccessRuleProtection($true,$false)
        $acl.AddAccessRule([Security.AccessControl.FileSystemAccessRule]::new($sid,'FullControl','ContainerInherit,ObjectInherit','None','Allow'))
        [void][IO.Directory]::CreateDirectory($dir,$acl)
      }
      $acl=[IO.Directory]::GetAccessControl($dir)
      $trusted=@($sid.Value,'S-1-5-18','S-1-5-32-544')
      if($acl.GetOwner([Security.Principal.SecurityIdentifier]).Value -notin $trusted){exit 1}
      $inherits=$false
      foreach($rule in $acl.GetAccessRules($true,$true,[Security.Principal.SecurityIdentifier])){
        if($rule.AccessControlType -ne 'Allow'){continue}
        if($rule.IdentityReference.Value -notin $trusted){exit 1}
        if($rule.IdentityReference.Value -eq $sid.Value -and $rule.InheritanceFlags.HasFlag([Security.AccessControl.InheritanceFlags]::ObjectInherit)){$inherits=$true}
      }
      if(-not $inherits){exit 1}
    `],{env:{...env,CK_PRIVATE_DIR:dir},stdio:'pipe',windowsHide:true,timeout:10000});
}
function save(){
  const item=candidate();
  const id=createHash('sha256').update(JSON.stringify(item)).digest('hex').slice(0,20);
  const rel='.ck/feedback/'+item.skill+'-'+id+'.json';
  if(realpathSync.native(git('rev-parse','--show-toplevel'))!==root ||
    !readFileSync(join(root,'AGENTS.md'),'utf8').includes('caokittenflow') ||
    git('ls-files','-z').split('\0').some(isFeedbackPath) || git('check-ignore','--',rel)!==rel)
    throw Error('Private untracked storage not verified');
  for(const part of ['.ck','.ck/feedback']){
    const dir=join(root,part);
    if(lstatSync(dir,{throwIfNoEntry:false})?.isSymbolicLink())throw Error('Linked path');
    if(part==='.ck/feedback')privateStore(dir);
    else if(!lstatSync(dir,{throwIfNoEntry:false})) mkdirSync(dir,{mode:0o700});
    const stat=lstatSync(dir);
    if(!stat.isDirectory()||stat.isSymbolicLink()||relative(dir,realpathSync.native(dir)))
      throw Error('Unsafe feedback directory');
  }
  const path=join(root,rel);
  try{
    writeFileSync(path,JSON.stringify({...item,recorded:new Date().toISOString()})+'\n',{flag:'wx',mode:0o600});
    console.log('Recorded',rel);
  }catch(e){
    if(e.code!=='EEXIST'||!lstatSync(path).isFile())throw e;
    const saved=JSON.parse(readFileSync(path,'utf8'));
    if(!saved || typeof saved.recorded!=='string' || new Date(saved.recorded).toISOString()!==saved.recorded ||
       Object.keys(saved).length!==4 || Object.keys(item).some(key=>saved[key]!==item[key]))
      throw Error('Invalid existing record');
    console.log('Already recorded',rel);
  }
}
try{save()}catch(e){
  console.error('Feedback not saved. Check sanitized input, source checkout, private directory and existing record.');
  process.exitCode=1;
}
