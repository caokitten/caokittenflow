import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,readdirSync,realpathSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
const home=mkdtempSync(join(tmpdir(),'ck install-'));
const env={...process.env,HOME:home,USERPROFILE:home};
const install=()=>execFileSync(process.execPath,[join(root,'scripts/install.mjs')],{cwd:home,env});
try{
  install();
  install();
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
}finally{
  rmSync(home,{recursive:true,force:true});
}
