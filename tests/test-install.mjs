import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {copyFileSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,realpathSync,rmSync,unlinkSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {shortPath} from './helpers/short-path.mjs';

const root=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
const home=mkdtempSync(join(tmpdir(),'ck install-'));
const env={...process.env,HOME:home,USERPROFILE:home};
const install=(src=root)=>execFileSync(process.execPath,[join(src,'scripts/install.mjs')],{cwd:home,env,stdio:'pipe',encoding:'utf8'});
try{
  const first=install(),again=install();
  assert.doesNotMatch(again,/ck-help/);
  assert.deepEqual(readdirSync(join(home,'.agents')),['skills']);
  const installed=join(home,'.agents','skills');
  const names=readdirSync(join(root,'skills'),{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name);
  assert.deepEqual(readdirSync(installed).sort(),names.sort());
  for(const name of names){
    const file=realpathSync(join(installed,name,'SKILL.md'));
    const source=join(root,'skills',name);
    assert.equal(file,join(source,'SKILL.md'));
    for(const [,ref] of readFileSync(file,'utf8').matchAll(/\]\((\.\.?\/[^)#]+)/g)){
      assert.equal(realpathSync(join(dirname(file),ref)),join(source,ref));
    }
  }
  // Simulate an upgrade from an installation missing only the new entry.
  unlinkSync(join(installed,'ck-help'));
  const upgrade=install();
  assert.match(upgrade,/^Linked 1 /);
  for(const output of [first,upgrade]){
    assert.match(output,/\$ck-help/);
    assert.match(output,/\/ck-help/);
  }
  assert.doesNotMatch(install(),/ck-help/);
  // Reinstall the same fixture through its short and long source paths.
  mkdirSync(join(home,'scripts'));
  copyFileSync(join(root,'scripts/install.mjs'),join(home,'scripts/install.mjs'));
  mkdirSync(join(home,'skills/ck-sample'),{recursive:true});
  writeFileSync(join(home,'skills/ck-sample/SKILL.md'),'fixture');
  const sample=install(shortPath(home));
  assert.match(sample,/^Linked 1 /);
  assert.doesNotMatch(sample,/ck-help/);
  assert.match(install(home),/^Linked 0 /);
  mkdirSync(join(home,'skills',names[0]));
  writeFileSync(join(home,'skills',names[0],'SKILL.md'),'conflicting source');
  assert.throws(()=>install(home),/Name conflict/);
  assert.match(install(),/^Linked 0 /);
}finally{
  rmSync(home,{recursive:true,force:true});
}
