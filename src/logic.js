// Pure numeric logic, shared by the UI and node --test.
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
// Percentages and scores: first clamp to 0..1,000,000, then to 0..100.
export function clampPercent(value) { return Math.round(clampNumber(clampNumber(value), 0, 100)); }
export function clampText(value, max = 100000) {
  return typeof value === 'string' ? value.slice(0, max) : '';
}

export function sanitizeWeights(weights, criteria) {
  const src = weights && typeof weights === 'object' ? weights : {};
  const out = {};
  for (const c of criteria) {
    const v = src[c.id];
    out[c.id] = v === undefined ? clampPercent(c.default) : clampPercent(v);
  }
  return out;
}
// Largest-remainder normalisation: always sums to exactly 100 (or stays
// all-zero when every weight is zero, never NaN).
export function normalizeWeights(weights, criteria) {
  const clean = sanitizeWeights(weights, criteria);
  const total = criteria.reduce((a, c) => a + clean[c.id], 0);
  if (total === 0) return clean;
  const exact = criteria.map((c) => ({ id: c.id, v: (clean[c.id] / total) * 100 }));
  const out = {};
  let assigned = 0;
  for (const e of exact) { out[e.id] = Math.floor(e.v); assigned += out[e.id]; }
  const byRemainder = [...exact].sort((a, b) => (b.v - Math.floor(b.v)) - (a.v - Math.floor(a.v)));
  for (let i = 0; assigned < 100 && i < byRemainder.length; i++, assigned++) out[byRemainder[i].id] += 1;
  return out;
}
export function sanitizeResults(results, defaults) {
  const r = results && typeof results === 'object' ? results : {};
  const rawMetrics = Array.isArray(r.metrics) ? r.metrics : [];
  const metrics = defaults.map((d, i) => {
    const m = rawMetrics[i] && typeof rawMetrics[i] === 'object' ? rawMetrics[i] : {};
    return { ...d, value: m.value === undefined ? clampPercent(d.value) : clampPercent(m.value) };
  });
  const count = (v, d) => Math.round(clampNumber(v === undefined ? d : v, 0, 1000000));
  return {
    metrics,
    passCount: count(r.passCount, 5),
    warnCount: count(r.warnCount, 2),
    failCount: count(r.failCount, 1),
    composite: r.composite === undefined ? 84 : clampPercent(r.composite),
    ranAt: typeof r.ranAt === 'string' ? r.ranAt.slice(0, 100) : null,
  };
}
