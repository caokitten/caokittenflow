import assert from 'node:assert/strict';
import {readdirSync,readFileSync,realpathSync,existsSync} from 'node:fs';
import {join,dirname,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
const read=p=>readFileSync(p,'utf8');
function checkLinks(path){
  for(const [,ref] of read(path).matchAll(/\]\(([^)]+)\)/g)){
    if(/^https?:/.test(ref))continue;
    const [file,section]=ref.split('#');
    const target=file?realpathSync(join(dirname(path),file)):path;
    assert.ok(!relative(root,target).startsWith('..'),path+' -> '+ref);
    if(section){
      const headings=[...read(target).matchAll(/^#{1,6} +(.+)$/gm)];
      assert.ok(headings.some(([,title])=>title.trim().toLowerCase().replaceAll(' ','-')===section),
        path+' -> missing heading '+ref);
    }
  }
}
for(const file of ['README.md','README.zh-CN.md','CHANGELOG.md','AGENTS.md'])checkLinks(join(root,file));
for(const area of ['skills','standards','workflows','profiles','adapters','docs','tests/cases']){
  const dir=join(root,area);
  for(const file of readdirSync(dir,{recursive:true}))if(file.endsWith('.md'))checkLinks(join(dir,file));
}
function routes(file,...targets){
  const source=read(join(root,file));
  for(const target of targets)assert.ok(source.includes(']('+target+')'),file+' -> '+target);
}
function sectionRoutes(file,title,...targets){
  const section=read(join(root,file)).split(/^## /m).find(s=>s.split(/\r?\n/,1)[0]===title);
  assert.ok(section,file+' missing '+title);
  for(const target of targets)assert.ok(section.includes(']('+target+')'),title+' -> '+target);
}
routes('skills/ck-help/SKILL.md','../../README.md#skills','../../standards/INDEX.md','../../profiles/INDEX.md','../../workflows/INDEX.md');
routes('tests/cases/help.md','../../skills/ck-help/SKILL.md');
routes('standards/INDEX.md','alignment.md','reassessment.md','engineering/maintenance.md','version-control/git.md','reuse.md','../workflows/INDEX.md',
  '../profiles/INDEX.md','../docs/doc-check.md','collaboration.md','../skills/ck-maintain-skills/SKILL.md');
routes('profiles/INDEX.md','../adapters/profiles/adapt.md','writing/caokitten.md','writing/concise.md',
  'learning/clear-tutor.md','design/editorial.md','design/minimal.md','../docs/doc-check.md');
routes('adapters/profiles/adapt.md','../../standards/files.md');
routes('docs/doc-check.md','../profiles/documentation/default.json');
routes('standards/writing/content.md','../../profiles/INDEX.md','../../profiles/writing/caokitten.md',
  'explanation.md','../design/microcopy.md');
routes('skills/ck-write/SKILL.md','../../standards/files.md','../../standards/writing/content.md',
  '../../adapters/profiles/adapt.md');
routes('tests/cases/writing.md','../../skills/ck-write/SKILL.md',
  '../../skills/ck-maintain-skills/references/evaluate.md#compare-only-the-variable-in-question');
routes('skills/ck-review/SKILL.md','../../standards/writing/content.md');
routes('skills/ck-learn/SKILL.md','../../profiles/INDEX.md','../../profiles/learning/clear-tutor.md');
routes('skills/ck-explain/SKILL.md','../../profiles/learning/clear-tutor.md');
routes('workflows/INDEX.md','../skills/ck-distill/SKILL.md');
routes('skills/ck-docs/SKILL.md','../../docs/doc-check.md','../../standards/writing/content.md');
for(const skill of ['ck-learn','ck-explain']){
  routes('skills/'+skill+'/SKILL.md','../../standards/writing/explanation.md');
}
routes('standards/collaboration.md','../adapters/agents/invoke.md');
routes('skills/ck-maintain-skills/SKILL.md','references/feedback.md');
// Critical boundaries must be visible on both direct and embedded paths.
for(const file of ['skills/ck-maintain-skills/SKILL.md','skills/ck-maintain-skills/references/feedback.md']){
  assert.match(read(join(root,file)),/explicit permission to list or read private feedback/i,file);
}
for(const file of ['profiles/INDEX.md','adapters/profiles/adapt.md']){
  assert.match(read(join(root,file)),/saving does not enable automatic loading or sync/i,file);
}
// Direct entry points share the recommendation boundary without running help.
for(const [file,base] of [
  ['standards/prompting/skills.md','../'],['standards/engineering/development.md','../'],['profiles/INDEX.md','../standards/'],
  ['adapters/profiles/adapt.md','../../standards/'],['workflows/INDEX.md','../standards/'],['standards/collaboration.md',''],
  ['skills/ck-docs/SKILL.md','../../standards/'],['skills/ck-maintain-skills/SKILL.md','../../standards/']
]){
  routes(file,base+'INDEX.md#offering-options');
  assert.doesNotMatch(read(join(root,file)),/ck-help\/SKILL\.md/);
}
routes('standards/INDEX.md','engineering/quality.md','design/interface.md','design/accessibility.md',
  'design/microcopy.md','documentation/quality.md#verify-a-claim','writing/content.md','writing/explanation.md','media/quality.md');
routes('standards/engineering/frontend.md','testing.md','../design/interface.md','../design/accessibility.md','../design/microcopy.md');
routes('standards/design/microcopy.md','accessibility.md','../writing/content.md');
routes('standards/design/interface.md','../../profiles/INDEX.md');
sectionRoutes('standards/documentation/quality.md','Verify a claim','../engineering/testing.md');
sectionRoutes('standards/documentation/quality.md','Document types','../writing/content.md');
routes('skills/ck-align/SKILL.md','../../standards/alignment.md','../../standards/INDEX.md',
  '../../standards/engineering/testing.md','../ck-grill/SKILL.md','../ck-develop/SKILL.md','../ck-docs/SKILL.md');
routes('standards/alignment.md','files.md#agent-instructions');
routes('skills/ck-grill/SKILL.md','../../standards/INDEX.md','../../standards/reassessment.md','../../profiles/INDEX.md');
routes('skills/ck-rethink/SKILL.md','../../standards/reassessment.md','../../standards/engineering/development.md');
routes('standards/reassessment.md','../skills/ck-grill/SKILL.md#decide-and-hand-back',
  'engineering/testing.md','engineering/maintenance.md','documentation/quality.md#lessons');
routes('standards/engineering/testing.md','../files.md');
routes('tests/cases/rethink.md','../../skills/ck-maintain-skills/references/evaluate.md');
// The decision guidance reused by reassessment must not route straight back to it.
const decision=read(join(root,'skills/ck-grill/SKILL.md')).split(/^## /m).find(s=>s.startsWith('Decide and hand back'));
assert.doesNotMatch(decision,/\]\([^)]*\/(?:reassessment\.md|ck-rethink\/SKILL\.md)[)#]/,'Recursive reassessment');
routes('skills/ck-review/SKILL.md','../../standards/INDEX.md','../../standards/engineering/testing.md');
routes('skills/ck-review/SKILL.md','../../standards/engineering/api.md','../../standards/engineering/frontend.md');
for(const skill of ['ck-docs','ck-review']){
  routes('skills/'+skill+'/SKILL.md','../../standards/documentation/quality.md#verify-a-claim');
}
routes('skills/cks/SKILL.md','../../standards/collaboration.md');
routes('skills/cks-review/SKILL.md','../cks/SKILL.md','../ck-review/SKILL.md');
routes('skills/cks-develop/SKILL.md','../cks/SKILL.md');
for(const skill of ['ck-develop','cks-develop']){
  routes('skills/'+skill+'/SKILL.md','../../standards/engineering/development.md');
}
routes('standards/engineering/api.md','testing.md');
routes('standards/engineering/development.md','api.md','frontend.md','../alignment.md','../reassessment.md','../INDEX.md','../files.md#agent-instructions',
  'testing.md','../../skills/ck-grill/SKILL.md','../../skills/ck-git/SKILL.md','../../skills/ck-review/SKILL.md',
  '../../skills/ck-docs/SKILL.md','../documentation/quality.md#lessons','../../skills/ck-distill/SKILL.md');
routes('standards/reuse.md','../workflows/INDEX.md');
routes('skills/ck-distill/SKILL.md','../../workflows/INDEX.md','../ck-maintain-skills/references/evaluate.md#workflow-admission','../../standards/documentation/quality.md#lessons');
routes('skills/ck-docs/SKILL.md','../../standards/documentation/quality.md#lessons','../../standards/files.md#agent-instructions');
routes('skills/ck-files/SKILL.md','../../standards/files.md','../ck-docs/SKILL.md');
routes('standards/documentation/placement.md','../files.md#agent-instructions','quality.md#lessons');
routes('skills/ck-maintain-skills/SKILL.md','../../standards/prompting/skills.md','references/check.md',
  'references/evaluate.md#compare-only-the-variable-in-question');
routes('skills/ck-maintain-skills/references/check.md','../../../standards/prompting/skills.md','agent-hooks.md',
  'evaluate.md#targeted-ablation','evaluate.md#workflow-admission');
const evaluation='skills/ck-maintain-skills/references/evaluate.md';
for(const title of ['Targeted ablation','Workflow admission','Cross-model and host checks']){
  sectionRoutes(evaluation,title,'#compare-only-the-variable-in-question','#decide-from-outcomes');
}
sectionRoutes(evaluation,'Compare only the variable in question','../../../standards/engineering/testing.md',
  '#decide-from-outcomes','#cross-model-and-host-checks','../../../adapters/agents/invoke.md#dsh');
sectionRoutes(evaluation,'Cross-model and host checks','../../../adapters/agents/invoke.md');
routes('adapters/agents/invoke.md','dsh.mjs','gemini.mjs','reads.mjs');
sectionRoutes(evaluation,'Decide from outcomes','feedback.md');
routes('standards/context/continuity.md','../documentation/quality.md#lessons','../INDEX.md','../reassessment.md');
routes('skills/ck-git/SKILL.md','../../standards/version-control/git.md','../../workflows/INDEX.md',
  '../../standards/engineering/development.md#evidence-and-delivery','../ck-review/SKILL.md','../ck-develop/SKILL.md');
routes('standards/version-control/git.md','branching.md','contribution.md','release.md','../../adapters/github/workflow.md');
const library=join(root,'workflows');
const methods=readdirSync(library,{recursive:true}).map(f=>f.replaceAll('\\','/'))
  .filter(f=>f.endsWith('.md') && f!=='INDEX.md');
const listed=[];
for(const [,label,file] of read(join(library,'INDEX.md')).matchAll(/\[([^\]]+)\]\(([^)]+\.md)\)/g)){
  if(file.startsWith('../'))continue; // References to other owners are checked by checkLinks.
  const title=read(join(library,file)).match(/^# (.+)$/m)?.[1];
  assert.equal(label,title,'Wrong workflow target: '+file);
  listed.push(file);
}
assert.ok(methods.length,'Empty workflow library');
assert.deepEqual(listed.sort(),methods.sort(),'Index each workflow exactly once');
for(const name of readdirSync(join(root,'skills'),{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name)){
  const base=join(root,'skills',name);
  assert.ok(existsSync(join(base,'SKILL.md')));
  if(name.startsWith('cks')) assert.match(read(join(base,'agents/openai.yaml')),/^ +allow_implicit_invocation: false$/m);
}
assert.ok(!existsSync(join(root,'skills/ck-cross-review/SKILL.md')));
console.log('OK: shared references, explicit collaboration policies and retired entry');
