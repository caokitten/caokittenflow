import {execFileSync} from 'node:child_process';
import {lstatSync,mkdirSync,realpathSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {isAbsolute,join,resolve} from 'node:path';
const target=process.argv[2];
if(!target||!isAbsolute(target))throw Error('Pass an absolute target repository root');
// A parent Git command can export its own repository, even with a different cwd.
const env=Object.fromEntries(Object.entries(process.env).filter(([k])=>!/^GIT_(DIR|COMMON_DIR|WORK_TREE|INDEX_FILE|OBJECT_DIRECTORY)$/i.test(k)));
const git=(...args)=>execFileSync('git',args,{cwd:target,env,encoding:'utf8'}).trimEnd();
if(realpathSync(git('rev-parse','--show-toplevel'))!==realpathSync(target))throw Error('Select repository root');
if(lstatSync(join(target,'.git')).isSymbolicLink())throw Error('Refuse linked .git path');
if(git('config','--list','--name-only').split(/\r?\n/).includes('core.hookspath'))throw Error('Existing hooksPath');
const common=realpathSync(git('rev-parse','--path-format=absolute','--git-common-dir'));
const dir=join(common,'hooks');
const existing=lstatSync(dir,{throwIfNoEntry:false});
if(resolve(realpathSync(target),git('rev-parse','--git-path','hooks'))!==dir ||
   existing?.isSymbolicLink())throw Error('Refuse redirected hooks directory');
const hook=join(dir,'pre-commit');
if(lstatSync(hook,{throwIfNoEntry:false}))throw Error('Existing pre-commit hook; integrate manually');
const quote=s=>"'"+s.replaceAll('\\','/').replaceAll("'","'\\''")+"'";
const script=fileURLToPath(new URL('../../skills/ck-docs/scripts/check-docs.mjs',import.meta.url));
if(!existing)mkdirSync(dir);
if(realpathSync(dir)!==dir)throw Error('Unexpected hooks destination');
writeFileSync(hook,'#!/bin/sh\n# caokittenflow docs\nexec '+quote(process.execPath)+' '+quote(script)+' --staged\n',{flag:'wx',mode:0o755});
console.log(hook);
