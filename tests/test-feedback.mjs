import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {chmodSync,mkdtempSync,mkdirSync,copyFileSync,readdirSync,readFileSync,writeFileSync,rmSync,symlinkSync} from 'node:fs';
import {basename,join,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {shortPath} from './helpers/short-path.mjs';
const base=mkdtempSync(join(tmpdir(),'ck-private-'));
const source=join(base,'skills repo'), project=join(base,'unrelated project');
const helper='skills/ck-maintain-skills/scripts/feedback.mjs';
const check='skills/ck-docs/scripts/check-docs.mjs';
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^GIT_/i.test(k)));
env.GIT_CONFIG_NOSYSTEM='1';
env.GIT_CONFIG_GLOBAL=join(base,'none');
const git=(cwd,...args)=>spawnSync('git',args,{cwd,env,encoding:'utf8'});
const ok=r=>assert.equal(r.status,0,r.stderr);
const sample={skill:'ck-review',observed:'Repeated a valid check',expected:'Reuse unchanged results'};
const save=(input=sample,script=join(base,'installed','scripts','feedback.mjs'))=>spawnSync(process.execPath,[script],{
  cwd:project,env:{...env,GIT_DIR:join(project,'.git'),GIT_WORK_TREE:project},
  input:JSON.stringify(input),encoding:'utf8'
});
try {
  for(const d of [source,project]){mkdirSync(d);ok(git(d,'init','-q'));}
  for(const f of [helper,check,'scripts/feedback-path.mjs','profiles/documentation/default.json','AGENTS.md','.gitignore']){
    mkdirSync(dirname(join(source,f)),{recursive:true});
    copyFileSync(new URL('../'+f,import.meta.url),join(source,f));
  }
  const linkType=process.platform==='win32'?'junction':'dir';
  symlinkSync(join(source,'skills/ck-maintain-skills'),join(base,'installed'),linkType);
  const before=readdirSync(project,{recursive:true});
  const store=join(source,'.ck','feedback');
  assert.equal(save({...sample,observed:'token=private'}).status,1);
  assert.equal(save({...sample,skill:'../wrong'}).status,1);
  const alias=join(shortPath(base),'skills repo');
  if(process.platform==='win32')mkdirSync(join(source,'.CK'));
  ok(save(sample,join(alias,helper)));
  assert.match(save().stdout,/Already recorded/);
  const names=readdirSync(store);
  assert.equal(names.length,1);
  const file=join(store,names[0]);
  const record=JSON.parse(readFileSync(file,'utf8'));
  assert.deepEqual(Object.keys(record).sort(),['expected','observed','recorded','skill']);
  for(const invalid of ['',JSON.stringify(sample),JSON.stringify({...record,expected:'different'})]){
    writeFileSync(file,invalid);
    assert.equal(save().status,1);
    assert.equal(readFileSync(file,'utf8'),invalid);
  }
  writeFileSync(file,JSON.stringify(record));
  if(process.platform==='win32'){
    for(const [flags,status] of [['ContainerInherit',1],['ObjectInherit',0]]){
      ok(spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',`
        $ErrorActionPreference='Stop'
        $sid=[Security.Principal.WindowsIdentity]::GetCurrent().User
        $acl=[Security.AccessControl.DirectorySecurity]::new()
        $acl.SetAccessRuleProtection($true,$false)
        $acl.AddAccessRule([Security.AccessControl.FileSystemAccessRule]::new($sid,'FullControl',$env:FLAGS,'None','Allow'))
        [IO.Directory]::SetAccessControl($env:STORE,$acl)
      `],{env:{...env,STORE:store,FLAGS:flags},encoding:'utf8'}));
      assert.equal(save().status,status,flags);
    }
  }
  ok(git(source,'add','.'));
  assert.equal(git(source,'ls-files','.ck/feedback').stdout,'');
  ok(git(source,'add','-f','.ck/feedback'));
  function checkStaged(cwd,status){
    const result=spawnSync(process.execPath,[join(alias,check),'--staged'],{cwd,env,encoding:'utf8'});
    assert.equal(result.status,status,result.stderr);
    if(status===2)assert.match(result.stderr,/Private skill feedback/);
  }
  checkStaged(source,2);
  assert.equal(save().status,1);
  ok(git(source,'rm','--cached','-r','.ck/feedback'));
  function denyFeedback(rel){
    assert.equal(save().status,1);
    checkStaged(source,2);
    ok(git(source,'update-index','--force-remove','--',rel));
  }
  const shortDir=basename(shortPath(join(source,'.ck')));
  if(shortDir.toLowerCase()!=='.ck'){
    const rel=shortDir+'/feedback/'+names[0];
    ok(git(source,'check-ignore','--',rel));
    assert.notEqual(git(source,'add','--',rel).status,0);
    ok(git(source,'add','-f','--',rel));
    assert.equal(git(source,'ls-files','--',rel).stdout.trim(),rel);
    denyFeedback(rel);
  }
  // The original short name may no longer resolve by the time Git runs the hook.
  const stagedAlias='CK1234~1/feedback/missing.json';
  const blob=git(source,'rev-parse',':AGENTS.md').stdout.trim();
  ok(git(source,'update-index','--add','--cacheinfo','100644',blob,stagedAlias));
  denyFeedback(stagedAlias);
  ok(git(source,'update-index','--add','--cacheinfo','100644',blob,'docs/feedback/example.json'));
  checkStaged(source,0);
  assert.match(save().stdout,/Already recorded/);
  assert.deepEqual(readdirSync(project,{recursive:true}),before);
  ok(git(source,'-c','user.name=test','-c','user.email=test@example.invalid','commit','-qm','fixture'));
  const wt=join(base,'linked');
  ok(git(source,'worktree','add','--detach',wt));
  for(const cwd of [wt,project]){
    const oid=git(cwd,'hash-object','-w',join(source,'AGENTS.md')).stdout.trim();
    ok(git(cwd,'update-index','--add','--cacheinfo','100644',oid,stagedAlias));
    checkStaged(cwd,cwd===wt?2:0);
    ok(git(cwd,'update-index','--force-remove','--',stagedAlias));
    mkdirSync(join(cwd,'.ck/feedback'),{recursive:true});
    writeFileSync(join(cwd,'.ck/feedback/test.json'),'{}');
    ok(git(cwd,'add','-f','.ck/feedback/test.json'));
    checkStaged(cwd,cwd===wt?2:0);
  }
  writeFileSync(join(source,'.gitignore'),'');
  assert.equal(save().status,1);
  copyFileSync(new URL('../.gitignore',import.meta.url),join(source,'.gitignore'));
  rmSync(store,{recursive:true});
  mkdirSync(store);
  if(process.platform==='win32')ok(spawnSync('icacls',[store,'/grant','*S-1-1-0:(OI)(CI)R']));
  else chmodSync(store,0o755);
  assert.equal(save().status,1);
  assert.deepEqual(readdirSync(store),[]);
  rmSync(store,{recursive:true});
  symlinkSync(project,store,linkType);
  assert.equal(save().status,1);
  assert.deepEqual(readdirSync(project).sort(),[".ck",".git"]);
  console.log('OK: source isolation, linked installation, dedup, staged guard, unsafe paths');
}finally{rmSync(base,{recursive:true,force:true});}
