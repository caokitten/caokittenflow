import {lstatSync,readdirSync,realpathSync} from 'node:fs';
import {isAbsolute,join} from 'node:path';
import {spawnSync} from 'node:child_process';

const target=process.argv[2];
const all=process.argv[3]==='--all';
if (!target || !isAbsolute(target) || !lstatSync(target).isDirectory())
  throw Error('Supply an explicit absolute project or module directory, not a link.');
const skip=new Set(['node_modules','vendor','dist','build','coverage','__pycache__','out','target','venv']);
const root=realpathSync(target);
// Ask Git once for ignored untracked paths; keep the same safe walk outside Git.
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^GIT_(DIR|COMMON_DIR|WORK_TREE|INDEX_FILE)$/i.test(k)));
const result=spawnSync('git',['ls-files','-z','--others','--ignored','--exclude-standard','--directory','--','.'],
  {cwd:root,env,encoding:'utf8',maxBuffer:16*1024*1024});
if(result.status!==0)console.error('Git ignores unavailable; using built-in exclusions only.');
const ignored=new Set(result.status===0?result.stdout.split('\0'):[]);
function list(dir, prefix=''){
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    const name=entry.name;
    if(entry.isSymbolicLink() || name.startsWith('.') || skip.has(name)) continue;
    if(ignored.has(prefix+name+(entry.isDirectory()?'/':'')))continue;
    const path=join(dir,name);
    if(entry.isDirectory()){
      if(lstatSync(join(path,'.git'),{throwIfNoEntry:false})) continue;
      list(path,prefix+name+'/');
    } else if(entry.isFile() && (all || /\.(mdx?|rst|adoc)$/i.test(name)))
      console.log(JSON.stringify(prefix+name));
  }
}
list(root);
