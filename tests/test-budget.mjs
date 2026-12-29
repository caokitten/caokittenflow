import {spawnSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,mkdirSync,renameSync,rmSync,existsSync,symlinkSync,unlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {shortPath} from './helpers/short-path.mjs';
const cwd=mkdtempSync(join(tmpdir(),'ck budget-'));
const env=Object.fromEntries(Object.entries(process.env).filter(([key])=>!/^GIT_/i.test(key)));
env.GIT_CONFIG_NOSYSTEM='1';
env.GIT_CONFIG_GLOBAL=join(cwd,'absent');
const call=(bin,...args)=>spawnSync(bin,args,{cwd,env,encoding:'utf8'});
const git=(...args)=>call('git',...args);
const ok=r=>assert.equal(r.status,0,r.stderr);
const installer=fileURLToPath(new URL('../adapters/git/install.mjs',import.meta.url));
const install=(target=cwd,extra={})=>spawnSync(process.execPath,[installer,target],{cwd,env:{...env,...extra},encoding:'utf8'});
const write=(p,s)=>writeFileSync(join(cwd,p),s);
const commit=()=>git('-c','user.email=test@example.invalid','-c','user.name=test','commit','-m','example');
try{
  ok(git('init','-q'));
  // A clean checkout has no staged diff, even with an oversized tracked file.
  write('README.md','x'.repeat(9001));
  ok(git('add','README.md'));
  ok(commit());
  const check=file=>call(process.execPath,fileURLToPath(new URL('../skills/ck-docs/scripts/check-docs.mjs',import.meta.url)),file);
  const clean=check('--staged');
  ok(clean);
  assert.equal(clean.stdout,'');
  const explicit=check('README.md');
  assert.equal(explicit.status,1);
  assert.match(explicit.stdout,/ERROR.*9001\/9000/);
  const alias=shortPath(cwd);
  ok(install(alias));
  assert.notEqual(install().status,0);
  mkdirSync(join(cwd,'.ck'));
  mkdirSync(join(cwd,'.ck','handoffs'));
  write('.gitignore','/.ck/handoffs/\n');
  const snapshot='.ck/handoffs/search.md';
  write(snapshot,'甲'.repeat(2401));
  ok(git('check-ignore',snapshot));
  const over=check(snapshot);
  assert.equal(over.status,1);
  assert.match(over.stdout,/handoff 2401\/2400/);
  const byAlias=check(join(alias,snapshot));
  assert.equal(byAlias.status,1,byAlias.stderr);
  assert.equal(byAlias.stdout,over.stdout);
  assert.equal(check(join(shortPath(join(cwd,'.ck','handoffs')),'search.md')).stdout,over.stdout);
  write(snapshot,'甲'.repeat(1200));
  ok(check(snapshot));
  assert.equal(git('ls-files',snapshot).stdout,'');
  write('.ck/docs.json','{"limits":{"handoff":[5,10]}}');
  assert.match(check(snapshot).stdout,/handoff 1200\/10/);
  mkdirSync(join(cwd,'docs'));
  assert.match(install(join(alias,'docs')).stderr,/Select repository root/);
  const redirected=join(cwd,'redirected');
  symlinkSync(join(cwd,'.ck','handoffs'),redirected,process.platform==='win32'?'junction':'dir');
  try{
    write('.ck/docs.json',JSON.stringify({exclude:['redirected/**']}));
    ok(check(join(alias,'redirected/search.md')));
    write('.ck/docs.json','{}');
    ok(check(join(alias,'redirected/ignored.js')));
    assert.match(check(join(alias,'redirected/search.md')).stderr,/Refuse linked path/);
  }finally{unlinkSync(redirected);}
  const long=join(cwd,'long name for rules');
  mkdirSync(long);
  write('.ck/docs.json',JSON.stringify({paths:{'long name for rules/*.txt':'plan'},exclude:['long name for rules/omit.md']}));
  for(const base of [long,shortPath(long)]){
    ok(check(join(base,'omit.md')));
    assert.equal(check(join(base,'missing.txt')).status,2);
  }
  write('.ck/docs.json',JSON.stringify({limits:{note:[2,3]},paths:{'docs/*.md':'note'},exclude:['docs/generated.md']}));
  ok(check(join(alias,'docs/generated.md')));
  write('docs/generated.md','ignore this');
  write('docs/中文 文档.md','abcd');
  ok(git('add','.'));
  write('docs/中文 文档.md','a');
  write('.ck/docs.json','{}');
  const denied=commit();
  assert.notEqual(denied.status,0);
  assert.match(denied.stderr,/ERROR.*4\/3/);
  write('docs/中文 文档.md','中🐱\r\n');
  ok(git('add','docs/中文 文档.md'));
  write('docs/中文 文档.md','long unstaged text');
  const allowed=commit();
  ok(allowed);
  assert.match(allowed.stderr,/WARN.*3\/3/);
  write('.ck/docs.json','{"limits":{"note":[9,2]}}');
  ok(git('add','.ck/docs.json'));
  assert.match(commit().stderr,/Invalid/);
  const other=join(cwd,'other'),chosen=join(cwd,'chosen'),linked=join(cwd,'linked');
  ok(git('init','-q',other));
  ok(git('init','-q',chosen));
  const otherGit=join(other,'.git');
  if(process.platform==='win32'){
    const mixed=join(chosen,'.git/Hooks');
    if(existsSync(mixed))renameSync(join(chosen,'.git/hooks'),mixed);
  }
  ok(install(chosen,{GIT_DIR:otherGit,GIT_COMMON_DIR:otherGit,GIT_WORK_TREE:chosen}));
  assert.ok(!existsSync(join(otherGit,'hooks/pre-commit')));
  assert.ok(existsSync(join(chosen,'.git/hooks/pre-commit')));

  const shared=join(cwd,'shared'),hooks=join(otherGit,'hooks');
  mkdirSync(shared);
  rmSync(hooks,{recursive:true,force:true});
  symlinkSync(shared,hooks,process.platform==='win32'?'junction':'dir');
  try{
    assert.notEqual(install(other).status,0);
    assert.ok(!existsSync(join(shared,'pre-commit')));
  }finally{unlinkSync(hooks);}
  ok(git('-C',other,'-c','user.name=test','-c','user.email=test@example.invalid','commit','--allow-empty','-qm','fixture'));
  ok(git('-C',other,'worktree','add','-q','--detach',linked));
  ok(install(linked));
  assert.ok(existsSync(join(hooks,'pre-commit')));
  console.log('OK: staged config and text, exclude, Unicode, CRLF, warn, block, existing hook');
}finally{rmSync(cwd,{recursive:true,force:true});}
