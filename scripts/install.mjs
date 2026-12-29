import {existsSync,lstatSync,mkdirSync,readdirSync,realpathSync,symlinkSync} from 'node:fs';
import {join} from 'node:path';
import {homedir} from 'node:os';
import {fileURLToPath} from 'node:url';
const src=fileURLToPath(new URL('../skills/',import.meta.url));
const dst=join(homedir(),'.agents','skills');
const pending=[];
for(const name of readdirSync(src)){
  const from=join(src,name), to=join(dst,name);
  if(!existsSync(join(from,'SKILL.md'))) continue;
  if(!/^(?:cks|cks?-[a-z0-9]+(?:-[a-z0-9]+)*)$/.test(name)) throw Error('Invalid skill name: '+name);
  if(lstatSync(to,{throwIfNoEntry:false})){
    if(realpathSync.native(to)!==realpathSync.native(from)) throw Error('Name conflict: '+to);
  } else pending.push([from,to]);
}
mkdirSync(dst,{recursive:true});
for(const [from,to] of pending) symlinkSync(from,to,process.platform==='win32'?'junction':'dir');
console.log('Linked '+pending.length+' skills in '+dst);
if(pending.some(([,to])=>to===join(dst,'ck-help')))
  console.log('Describe your goal to $ck-help (Codex) or /ck-help (Antigravity CLI) to find a skill or customization.');
