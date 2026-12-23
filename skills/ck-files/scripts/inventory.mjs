import {lstatSync,readdirSync,realpathSync} from 'node:fs';
import {isAbsolute,join} from 'node:path';

const target=process.argv[2];
const all=process.argv[3]==='--all';
if (!target || !isAbsolute(target) || !lstatSync(target).isDirectory())
  throw Error('Supply an explicit absolute project or module directory, not a link.');
const skip=new Set(['node_modules','vendor','dist','build','coverage','__pycache__']);
function list(dir, prefix=''){
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    const name=entry.name;
    if(entry.isSymbolicLink() || name.startsWith('.') || skip.has(name)) continue;
    const path=join(dir,name);
    if(entry.isDirectory()){
      if(lstatSync(join(path,'.git'),{throwIfNoEntry:false})) continue;
      list(path,prefix+name+'/');
    } else if(entry.isFile() && (all || /\.(mdx?|rst|adoc)$/i.test(name)))
      console.log(JSON.stringify(prefix+name));
  }
}
list(realpathSync(target));
