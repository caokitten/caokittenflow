import {mkdtempSync,mkdirSync,writeFileSync,rmSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const base=mkdtempSync(join(tmpdir(),'ck-docs-test-'));
const script=fileURLToPath(new URL('../skills/ck-files/scripts/inventory.mjs',import.meta.url));
const run=(...args)=>spawnSync(process.execPath,[script,...args],{cwd:base,encoding:'utf8'});
try {
  const module=join(base,'sample','web');
  for (const dir of ['docs','node_modules','nested/.git']) mkdirSync(join(module,dir),{recursive:true});
  for (const f of ['../README.md','docs/guide.md','nested/index.md','node_modules/readme.md'])
    writeFileSync(join(module,f),'private content');
  const before=readdirSync(base,{recursive:true});
  assert.notEqual(run().status,0);
  assert.notEqual(run('sample').status,0);
  const result=run(module);
  assert.equal(result.status,0,result.stderr);
  assert.equal(result.stdout.trim(),'"docs/guide.md"');
  assert.deepEqual(readdirSync(base,{recursive:true}),before);
} finally {rmSync(base,{recursive:true,force:true});}
