// Sums the tokens of every model answer in copied Claude Code transcripts (counts only, no text).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const seen = new Map();
const walk = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = join(d, e.name);
  if (e.isDirectory()) return walk(p);
  if (!e.name.endsWith('.jsonl')) return;
  for (const l of readFileSync(p, 'utf8').split('\n')) try {
    const m = JSON.parse(l).message;
    if (m?.usage && m.id) seen.set(m.id, m);
  } catch { /* a line cut by the copy */ }
});
walk(process.argv[2]);
const sum = {};
for (const m of seen.values()) {
  const s = (sum[m.model] ??= { answers: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });
  s.answers++; s.input += m.usage.input_tokens ?? 0; s.output += m.usage.output_tokens ?? 0;
  s.cacheRead += m.usage.cache_read_input_tokens ?? 0; s.cacheWrite += m.usage.cache_creation_input_tokens ?? 0;
}
console.log('USAGE', JSON.stringify(sum));
