// Read-only load test for OpenMind live. No writes to the learner database.
const BASE = (process.argv[2] || 'https://non-profit-bay.vercel.app').replace(/\/$/, '');
const LEVELS = (process.argv[3] || '30,80,150').split(',').map(Number);
const DURATION_MS = Number(process.argv[4] || 8000);
const MIX = [
  '/api/ready',
  '/api/ready',
  '/api/health',
  '/api/concepts?concept=fractions',
  '/api/question?conceptId=fractions&seed=42',
  '/',
];
async function one(i) {
  const path = MIX[i % MIX.length];
  const t0 = performance.now();
  try {
    const res = await fetch(BASE + path, { headers: { 'accept': '*/*' }, signal: AbortSignal.timeout(25000) });
    const body = await res.text();
    const ms = performance.now() - t0;
    return { path, status: res.status, ms, len: body.length, cache: res.headers.get('x-vercel-cache') || '' };
  } catch (e) {
    return { path, status: 0, ms: performance.now() - t0, error: String(e.message || e) };
  }
}
function pct(arr, p) { if (!arr.length) return 0; const s = [...arr].sort((a, b) => a - b); return Math.round(s[Math.min(s.length - 1, Math.floor(p * s.length / 100))]); }
console.log(`Load test ${BASE} levels=${LEVELS} duration=${DURATION_MS}ms (read-only endpoints)`);
for (const level of LEVELS) {
  const results = [];
  let started = 0, stopped = false;
  const endAt = Date.now() + DURATION_MS;
  async function worker() {
    for (;;) {
      if (stopped || Date.now() >= endAt) break;
      const r = await one(started++);
      results.push(r);
    }
  }
  const t0 = performance.now();
  await Promise.all(Array.from({ length: level }, worker));
  stopped = true;
  const wall = performance.now() - t0;
  const byStatus = {};
  const byPath = {};
  for (const r of results) {
    byStatus[r.status] = (byStatus[r.status] || 0) + 1;
    const p = byPath[r.path] || (byPath[r.path] = { n: 0, err: 0, ms: [], statuses: {} });
    p.n++; if (r.status >= 400 || r.status === 0) p.err++;
    p.ms.push(r.ms); p.statuses[r.status] = (p.statuses[r.status] || 0) + 1;
  }
  console.log(`\n== concurrency ${level}: total=${results.length} in ${Math.round(wall)}ms rps=${(results.length / (wall / 1000)).toFixed(1)} statuses=${JSON.stringify(byStatus)}`);
  console.log(`   latency ms all: p50=${pct(results.map(r => r.ms), 50)} p95=${pct(results.map(r => r.ms), 95)} p99=${pct(results.map(r => r.ms), 99)} max=${pct(results.map(r => r.ms), 100)}`);
  for (const [p, v] of Object.entries(byPath)) {
    console.log(`   ${p}: n=${v.n} err=${v.err} p50=${pct(v.ms, 50)} p95=${pct(v.ms, 95)} max=${pct(v.ms, 100)} statuses=${JSON.stringify(v.statuses)}`);
  }
  const errs = results.filter(r => r.status === 0 || r.status >= 500);
  if (errs.length) console.log('   sample errors:', JSON.stringify(errs.slice(0, 3)));
}
const ready = await fetch(BASE + '/api/ready').then(r => r.text()).catch(e => String(e));
console.log('\n/api/ready final:', ready.slice(0, 700));
