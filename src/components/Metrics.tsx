import { useEffect, useRef, useState } from 'react';
import { Play, RefreshCw, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { DEFAULT_METRICS, CRITERIA, type MetricBand } from '../data';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { clampPercent, sanitizeResults } from '../logic.js';

const STORAGE_KEY = 'agentscore.run-results';

type RunResults = {
  metrics: MetricBand[];
  passCount: number;
  warnCount: number;
  failCount: number;
  composite: number;
  ranAt: string | null;
};

const INITIAL: RunResults = {
  metrics: DEFAULT_METRICS,
  passCount: 5,
  warnCount: 2,
  failCount: 1,
  composite: 84,
  ranAt: null,
};

const RUN_MS = 1500;

function flagIcon(composite: number) {
  if (composite >= 80)
    return { Icon: CheckCircle2, label: 'All clear', color: 'text-aqua-deep', bg: 'bg-aqua' };
  if (composite >= 65)
    return { Icon: AlertTriangle, label: 'Needs review', color: 'text-tangerine-deep', bg: 'bg-tangerine' };
  return { Icon: XCircle, label: 'Failing', color: 'text-cherry-deep', bg: 'bg-cherry' };
}

function jitter(base: number, amp: number) {
  const v = base + Math.round((Math.random() - 0.5) * 2 * amp);
  return Math.max(0, Math.min(100, v));
}

export default function Metrics() {
  const [results, setResults] = useLocalStorage<RunResults>(STORAGE_KEY, INITIAL, (v) => sanitizeResults(v, DEFAULT_METRICS));
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const runSync = () => {
    if (running) return;
    setRunning(true);
    timer.current = setTimeout(() => {
      const grounded = jitter(results.metrics[0]?.value ?? 84, 14);
      const citation = jitter(results.metrics[1]?.value ?? 77, 16);
      const pass = jitter(results.passCount, 2);
      const warn = jitter(results.warnCount, 2);
      const fail = jitter(results.failCount, 2);
      const composite = Math.round((grounded + citation) / 2);
      setResults({
        metrics: [
          { ...results.metrics[0], value: grounded },
          { ...results.metrics[1], value: citation },
        ],
        passCount: pass,
        warnCount: warn,
        failCount: fail,
        composite,
        ranAt: new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        }),
      });
      setRunning(false);
    }, RUN_MS);
  };

  const flag = flagIcon(results.composite);

  return (
    <section id="metrics" className="relative bg-lemon py-16 sm:py-24">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-4 checkerboard-pink border-b-[3px] border-cocoa" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-4 checkerboard-pink border-t-[3px] border-cocoa" />
      <div className="relative mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[3px] border-cocoa bg-aqua px-4 py-1 text-xs font-extrabold uppercase tracking-[0.25em] shadow-pop-sm">
            Live dashboard
          </span>
          <h2 className="mt-4 font-display text-4xl text-cocoa outline-text sm:text-5xl">Evaluation Metrics</h2>
          <p className="mx-auto mt-3 max-w-lg font-semibold text-cocoa-soft">
            Run an evaluation sync to re-score groundedness and citation accuracy across the golden set.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* viz bars */}
          <div className="space-y-6">
            <div className="card-pop bg-white p-6">
              <h3 className="font-display text-lg text-cocoa">Metric breakdown</h3>
              <div className="mt-5 space-y-5">
                {results.metrics.map((m) => (
                  <div key={m.key}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display text-base text-cocoa">{m.label}</p>
                        <p className="text-xs font-semibold text-cocoa-fade">{m.detail}</p>
                      </div>
                      <span className="font-display text-3xl" style={{ color: m.color }}>
                        {running ? '–' : m.value}
                        <span className="text-base text-cocoa-fade">%</span>
                      </span>
                    </div>
                    <div className="mt-2 h-5 w-full rounded-full border-[3px] border-cocoa bg-cream">
                      <div
                        className="meter-fill h-full rounded-full"
                        style={{
                          width: running ? '0%' : `${clampPercent(m.value)}%`,
                          background: m.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* per-criterion snapshot from the rubric */}
            <div className="card-pop bg-cocoa p-6 text-cream">
              <h3 className="font-display text-lg text-lemon">Rubric-weighted snapshot</h3>
              <p className="mt-1 text-xs font-semibold text-cream/70">
                Current judge weights (from the Rubric Builder), drawn against the last composite score.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-5">
                {CRITERIA.map((c) => (
                  <div key={c.id} className="text-center">
                    <div className="mx-auto flex h-20 w-full items-end overflow-hidden rounded-xl border-[3px] border-lemon/40 bg-cocoa-soft/40">
                      <div
                        className="meter-fill w-full rounded-t-lg"
                        style={{
                          height: `${running ? 0 : clampPercent(results.composite)}%`,
                          background: c.color,
                        }}
                      />
                    </div>
                    <p className="mt-2 text-[11px] font-extrabold uppercase tracking-widest text-cream/80">
                      {c.short}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* run panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="card-pop bg-cream p-6">
              <h3 className="font-display text-lg text-cocoa">Run Evaluation Sync</h3>
              <p className="mt-1 text-sm font-semibold text-cocoa-soft">
                Re-runs the judge against every golden-set scenario and refreshes the flags below.
              </p>

              <div className="mt-5 rounded-2xl border-[3px] border-cocoa bg-white p-4 text-center">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-cocoa-fade">
                  Composite score
                </p>
                <p className={`mt-1 font-display text-5xl ${flag.color}`}>{running ? '–' : results.composite}</p>
                <div
                  className={`mt-2 inline-flex items-center gap-1.5 rounded-full border-2 border-cocoa px-3 py-1 text-xs font-extrabold uppercase tracking-widest ${flag.bg} text-cocoa`}
                >
                  <flag.Icon size={14} strokeWidth={2.5} /> {flag.label}
                </div>
              </div>

              {/* flag counts */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[
                  { label: 'Pass', value: results.passCount, bg: 'bg-aqua' },
                  { label: 'Warn', value: results.warnCount, bg: 'bg-tangerine' },
                  { label: 'Fail', value: results.failCount, bg: 'bg-cherry' },
                ].map((s) => (
                  <div key={s.label} className={`rounded-xl border-[3px] border-cocoa p-2 ${s.bg}`}>
                    <p className={`font-display text-2xl ${s.label === 'Fail' ? 'text-white' : 'text-cocoa'}`}>{running ? '–' : s.value}</p>
                    <p className={`text-[10px] font-extrabold uppercase tracking-widest ${s.label === 'Fail' ? 'text-white' : 'text-cocoa'}`}>{s.label}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={runSync}
                disabled={running}
                className={`pill-btn mt-5 w-full text-lg ${
                  running ? 'bg-cream-dark text-cocoa-fade cursor-wait' : 'bg-cherry text-white animate-wiggle hover:animate-none'
                }`}
              >
                {running ? (
                  <>
                    <RefreshCw size={18} strokeWidth={3} className="animate-spin" /> Syncing…
                  </>
                ) : (
                  <>
                    <Play size={18} strokeWidth={3} /> Run Evaluation Sync
                  </>
                )}
              </button>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full border-2 border-cocoa bg-cream">
                <div
                  className="h-full rounded-full bg-aqua-deep transition-all duration-[1500ms] ease-linear"
                  style={{ width: running ? '100%' : '0%' }}
                />
              </div>

              <p className="mt-3 text-center text-xs font-bold text-cocoa-fade">
                {running
                  ? 'Scoring 240 scenarios against the rubric…'
                  : results.ranAt
                    ? `Last sync · ${results.ranAt}`
                    : 'No sync run yet — hit the button to score.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
