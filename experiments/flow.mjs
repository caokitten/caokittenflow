// Host-neutral, no filesystem, subprocess or network access.
export function next(flow, artifacts) {
  if (flow?.version !== 1 || !Array.isArray(flow.steps) || !flow.steps.length)
    throw Error('Invalid workflow');
  const keys = new Set(['request']);
  const valid = x => typeof x === 'string' && x.trim().length > 0;
  for (const {role, inputs, instruction, output} of flow.steps) {
    if (![role, instruction, output].every(valid) || !Array.isArray(inputs) ||
        !inputs.every(k => keys.has(k)) || keys.has(output))
      throw Error('Invalid step: ' + output);
    keys.add(output);
  }
  let pending;
  for (const key of keys) {
    if (!Object.hasOwn(artifacts, key)) {
      if (key === 'request') throw Error('Missing request');
      pending ??= key;
    } else if (pending || !valid(artifacts[key])) throw Error('Invalid artifact: ' + key);
  }
  if (!pending) return {done:true, result:artifacts[flow.steps.at(-1).output]};
  const {role, instruction, inputs, output} = flow.steps.find(s => s.output === pending);
  return {done:false, role, instruction, output,
    inputs:Object.fromEntries(inputs.map(k => [k, artifacts[k]]))};
}

export async function run(flow, initial, invoke) {
  const artifacts = {...initial};
  for (;;) {
    const step = next(flow, artifacts);
    if (step.done) return step.result;
    const result = await invoke(step);
    if (typeof result !== 'string' || !result.trim()) throw Error('Empty output: ' + step.output);
    Object.defineProperty(artifacts, step.output, {value:result, enumerable:true});
  }
}
