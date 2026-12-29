import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {realpathSync} from 'node:fs';

// Let Windows supply the actual alias. Some volumes disable 8.3 names.
export function shortPath(dir){
  if(process.platform!=='win32')return dir;
  const alias=execFileSync('cmd.exe',['/d','/u','/c','for %I in (.) do @echo %~fsI'],
    {cwd:dir,encoding:'utf16le',windowsHide:true}).trim();
  assert.equal(realpathSync.native(alias),realpathSync.native(dir));
  if(alias===realpathSync.native(dir))console.log('8.3 alias unavailable on this volume');
  return alias;
}
