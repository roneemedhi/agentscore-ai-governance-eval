import { useMemo, useState } from 'react';
import { Table2, Filter } from 'lucide-react';
import { GOLDEN_SET, CRITERIA, type Flag, type ScenarioRecord } from '../data';
import { clampPercent } from '../logic.js';

const FLAGS: Record<Flag, { label: string; bg: string; text: string }> = {
  pass: { label: 'Pass', bg: 'bg-aqua', text: 'text-cocoa' },
  warn: { label: 'Warn', bg: 'bg-tangerine', text: 'text-cocoa' },
  fail: { label: 'Fail', bg: 'bg-cherry', text: 'text-white' },
};

function FlagPill({ flag }: { flag: Flag }) {
  const f = FLAGS[flag];
  return (
    <span
      className={`inline-flex items-center rounded-full border-2 border-cocoa px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-widest shadow-pop-sm ${f.bg} ${f.text}`}
    >
      {f.label}
    </span>
  );
}

function MiniBars({ row }: { row: ScenarioRecord }) {
  return (
    <div className="flex h-2.5 w-full gap-1">
      {CRITERIA.map((c) => {
        const v = row[c.id as keyof ScenarioRecord] as number;
        return (
          <div
            key={c.id}
            className="flex-1 overflow-hidden rounded-full border border-cocoa/60 bg-cream"
            title={`${c.label}: ${v}`}
          >
            <div className="h-full rounded-full" style={{ width: `${clampPercent(v)}%`, background: c.color }} />
          </div>
        );
      })}
    </div>
  );
}

const FILTERS = ['all', 'pass', 'warn', 'fail'] as const;
type FilterKey = (typeof FILTERS)[number];

export default function GoldenSetTable() {
  const [filter, setFilter] = useState<FilterKey>('all');

  const rows = useMemo(
    () => (filter === 'all' ? GOLDEN_SET : GOLDEN_SET.filter((r) => r.flag === filter)),
    [filter]
  );

  const counts = useMemo(
    () => ({
      pass: GOLDEN_SET.filter((r) => r.flag === 'pass').length,
      warn: GOLDEN_SET.filter((r) => r.flag === 'warn').length,
      fail: GOLDEN_SET.filter((r) => r.flag === 'fail').length,
    }),
    []
  );

  return (
    <section id="golden-set" className="bg-cream-dark py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[3px] border-cocoa bg-tangerine px-4 py-1 text-xs font-extrabold uppercase tracking-[0.25em] shadow-pop-sm">
            <Table2 size={14} strokeWidth={2.5} /> Scenario log
          </span>
          <h2 className="mt-4 font-display text-4xl text-cherry outline-text sm:text-5xl">Golden Set Log</h2>
          <p className="mx-auto mt-3 max-w-lg font-semibold text-cocoa-soft">
            Every recorded evaluation in one place. Filter by flag to triage the regressions first.
          </p>
        </div>

        {/* summary chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => {
            const count = f === 'all' ? GOLDEN_SET.length : counts[f as keyof typeof counts];
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`flex items-center gap-2 rounded-full border-[3px] border-cocoa px-4 py-2 text-sm font-extrabold uppercase tracking-wider transition-all ${
                  filter === f ? 'bg-cocoa text-lemon shadow-pop-sm' : 'bg-white text-cocoa hover:bg-lemon/60'
                }`}
              >
                {f !== 'all' && <Filter size={14} strokeWidth={2.5} />}
                {f}
                <span
                  className={`rounded-full border-2 border-cocoa px-1.5 text-xs ${
                    filter === f ? 'bg-lemon text-cocoa' : 'bg-cream text-cocoa'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* table */}
        <div className="mt-8 overflow-x-auto">
          <div className="card-pop min-w-[820px]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-cocoa text-cream">
                  <th className="px-4 py-3 text-[11px] font-extrabold uppercase tracking-widest">ID</th>
                  <th className="px-4 py-3 text-[11px] font-extrabold uppercase tracking-widest">Prompt</th>
                  <th className="px-4 py-3 text-[11px] font-extrabold uppercase tracking-widest">Model</th>
                  <th className="px-4 py-3 text-[11px] font-extrabold uppercase tracking-widest">Metric bars</th>
                  <th className="px-4 py-3 text-[11px] font-extrabold uppercase tracking-widest">Flag</th>
                  <th className="px-4 py-3 text-[11px] font-extrabold uppercase tracking-widest">Logged</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.id}
                    className={`align-middle ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'} border-t-2 border-cocoa/15`}
                  >
                    <td className="px-4 py-3 font-display text-sm text-cocoa">{row.id}</td>
                    <td className="px-4 py-3 max-w-[280px]">
                      <p className="text-sm font-semibold text-cocoa-soft line-clamp-2">{row.prompt}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full border-2 border-cocoa bg-aqua-soft px-2.5 py-0.5 text-xs font-extrabold text-cocoa">
                        {row.model}
                      </span>
                    </td>
                    <td className="px-4 py-3 min-w-[160px]">
                      <MiniBars row={row} />
                    </td>
                    <td className="px-4 py-3">
                      <FlagPill flag={row.flag} />
                    </td>
                    <td className="px-4 py-3 text-xs font-bold text-cocoa-fade whitespace-nowrap">{row.logged}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-4 text-center text-xs font-bold text-cocoa-fade">
          Showing {rows.length} of {GOLDEN_SET.length} scenarios · mock data for demonstration
        </p>
      </div>
    </section>
  );
}
