import {readFileSync} from 'node:fs';
import {next} from './flow.mjs';
try {
  const path = process.argv[2] ?? new URL('./workflows/plan-review.json', import.meta.url);
  const flow = JSON.parse(readFileSync(path,'utf8'));
  const input = JSON.parse(readFileSync(0,'utf8').replace(/^\uFEFF/, ''));
  console.log(JSON.stringify(next(flow, input)));
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
