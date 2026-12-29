import {mkdtempSync,mkdirSync,writeFileSync,rmSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const base=mkdtempSync(join(tmpdir(),'ck-docs-test-'));
const script=fileURLToPath(new URL('../skills/ck-files/scripts/inventory.mjs',import.meta.url));
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^GIT_/i.test(k)));
env.GIT_CONFIG_NOSYSTEM='1';
env.GIT_CONFIG_GLOBAL=join(base,'absent');
const run=(...args)=>spawnSync(process.execPath,[script,...args],{cwd:base,env,encoding:'utf8'});
try {
  const module=join(base,'sample','web');
  for (const dir of ['docs','node_modules','nested/.git','target','out','venv']) mkdirSync(join(module,dir),{recursive:true});
  for (const f of ['../README.md','docs/guide.md','nested/index.md','node_modules/readme.md','target/api.md','out/page.md','venv/setup.md'])
    writeFileSync(join(module,f),'private content');
  const before=readdirSync(base,{recursive:true});
  assert.notEqual(run().status,0);
  assert.notEqual(run('sample').status,0);
  const result=run(module);
  assert.equal(result.status,0,result.stderr);
  assert.equal(result.stdout.trim(),'"docs/guide.md"');
  assert.deepEqual(readdirSync(base,{recursive:true}),before);
  const git=(...args)=>{
    const r=spawnSync('git',args,{cwd:base,env,encoding:'utf8'});
    assert.equal(r.status,0,r.stderr);
  };
  git('init','-q');
  writeFileSync(join(module,'docs/tracked.md'),'kept');
  git('add','-f','sample/web/docs/tracked.md');
  writeFileSync(join(base,'.gitignore'),'tracked.md\nignored*\n');
  for(const f of ['docs/ignored.md','docs/ignored.txt','docs/code.js'])writeFileSync(join(module,f),'demo');
  const listed=flags=>{
    const r=run(module,...flags);
    assert.equal(r.status,0,r.stderr);
    return r.stdout.trim().split(/\r?\n/).map(line=>JSON.parse(line)).sort();
  };
  assert.deepEqual(listed([]),['docs/guide.md','docs/tracked.md']);
  assert.deepEqual(listed(['--all']),['docs/code.js','docs/guide.md','docs/tracked.md']);
} finally {rmSync(base,{recursive:true,force:true});}
