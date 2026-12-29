// Git preserves the spelling used at add time. A short name may no longer
// resolve at commit time, so reserve the alias form in the source index too.
export function isFeedbackPath(path){
  const [root,folder]=path.split('/',2);
  return /^feedback$/i.test(folder) &&
    (/^\.ck$/i.test(root) || (root.length<=8 && /^[^.~]+~\d+$/.test(root)));
}
