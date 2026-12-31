import { RotateCcw, Save, SlidersHorizontal, Weight } from 'lucide-react';
import { CRITERIA, type Criterion } from '../data';
import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { clampPercent, normalizeWeights, sanitizeWeights } from '../logic.js';

const STORAGE_KEY = 'agentscore.rubric-weights';

type Weights = Record<string, number>;

const DEFAULT_WEIGHTS: Weights = Object.fromEntries(CRITERIA.map((c) => [c.id, c.default]));

const PASS_THRESHOLD = 70;

function WeightRow({
  criterion,
  value,
  total,
  onChange,
  onClampNote,
}: {
  criterion: Criterion;
  value: number;
  total: number;
  onChange: (v: number) => void;
  onClampNote: (note: string) => void;
}) {
  const share = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div className="rounded-2xl border-[3px] border-cocoa bg-white p-4 shadow-pop-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[3px] border-cocoa font-display text-xs"
            style={{ background: criterion.color, color: '#3A2318' }}
          >
            {criterion.short}
          </span>
          <div>
            <p className="font-display text-base text-cocoa">{criterion.label}</p>
            <p className="text-xs font-semibold text-cocoa-fade">{criterion.description}</p>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <input
            type="number"
            min={0}
            max={100}
            value={value}
            aria-label={`${criterion.label} weight number`}
            onChange={(e) => {
              const raw = Number(e.target.value);
              const clamped = clampPercent(raw);
              if (Number.isFinite(raw) && raw !== clamped) {
                onClampNote(`${criterion.label} weight was limited to ${clamped}. Weights stay between 0 and 100.`);
              }
              onChange(clamped);
            }}
            className="w-20 rounded-xl border-[3px] border-cocoa bg-cream px-2 py-1 text-center font-display text-2xl text-cocoa"
          />
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-cocoa-fade">{share}% of rubric</p>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(clampPercent(e.target.value))}
        className="rubric-slider mt-4"
        style={{ color: criterion.color }}
        aria-label={`${criterion.label} weight`}
      />
      <div className="mt-1.5 flex justify-between text-[10px] font-extrabold uppercase tracking-widest text-cocoa-fade">
        <span>0</span>
        <span>50</span>
        <span>100</span>
      </div>
    </div>
  );
}

export default function RubricBuilder() {
  const [weights, setWeights, resetWeights] = useLocalStorage<Weights>(STORAGE_KEY, DEFAULT_WEIGHTS, (v) => sanitizeWeights(v, CRITERIA));
  const [clampNote, setClampNote] = useState('');

  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  const normalized = (id: string) => (total > 0 ? (weights[id] / total) * 100 : 0);

  const setOne = (id: string, v: number) => setWeights((prev) => ({ ...prev, [id]: v }));

  const normalizeAll = () => {
    if (total === 0) return;
    setWeights((prev) => normalizeWeights(prev, CRITERIA));
  };

  const balanced = total === 100;

  return (
    <section id="rubric" className="relative overflow-hidden bg-aqua py-16 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="h-full w-full checkerboard" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[3px] border-cocoa bg-lemon px-4 py-1 text-xs font-extrabold uppercase tracking-[0.25em] shadow-pop-sm">
            <SlidersHorizontal size={14} strokeWidth={2.5} /> Configure the judge
          </span>
          <h2 className="mt-4 font-display text-4xl text-cocoa outline-text sm:text-5xl">Judge Rubric Builder</h2>
          <p className="mx-auto mt-5 w-fit max-w-lg -rotate-1 rounded-xl border-[3px] border-cocoa bg-cream px-5 py-2.5 font-semibold text-cocoa shadow-pop-sm">
            Drag each slider to weight what matters. Weights are saved to your browser — no server, no sync, all local.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* sliders */}
          <div className="space-y-4">
            {CRITERIA.map((c) => (
              <WeightRow
                key={c.id}
                criterion={c}
                value={weights[c.id] ?? 0}
                total={total}
                onChange={(v) => setOne(c.id, v)}
                onClampNote={setClampNote}
              />
            ))}
            {clampNote && (
              <p role="status" className="rounded-xl border-[3px] border-cocoa bg-cream px-4 py-3 text-sm font-bold text-cocoa">
                {clampNote}
              </p>
            )}
          </div>

          {/* summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="card-pop bg-cream p-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-cocoa bg-lemon shadow-pop-sm">
                  <Weight size={18} strokeWidth={2.5} className="text-cocoa" />
                </span>
                <h3 className="font-display text-lg text-cocoa sm:text-xl">Rubric summary</h3>
              </div>

              <div className="mt-5 space-y-3">
                {CRITERIA.map((c) => {
                  const pct = normalized(c.id);
                  return (
                    <div key={c.id}>
                      <div className="flex items-center justify-between text-sm font-extrabold text-cocoa">
                        <span>{c.label}</span>
                        <span>{pct.toFixed(0)}%</span>
                      </div>
                      <div className="mt-1 h-3 w-full rounded-full border-[3px] border-cocoa bg-white">
                        <div
                          className="meter-fill h-full rounded-full"
                          style={{ width: `${pct}%`, background: c.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl border-[3px] border-cocoa bg-white p-4 text-center">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-cocoa-fade">Total weight</p>
                <p
                  className={`mt-1 font-display text-4xl ${balanced ? 'text-aqua-deep' : 'text-cherry'}`}
                >
                  {total}
                </p>
                <p className={`text-sm font-bold ${balanced ? 'text-cocoa-soft' : 'text-cherry'}`}>
                  {balanced
                    ? 'Weights sum to 100 — rubric is balanced.'
                    : `Off by ${Math.abs(100 - total)} — normalize to 100 for clean scoring.`}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={normalizeAll}
                    disabled={balanced || total === 0}
                    className="pill-btn flex-1 bg-lemon text-cocoa text-sm disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Save size={15} strokeWidth={3} /> Normalize to 100
                  </button>
                  <button
                    type="button"
                    onClick={resetWeights}
                    className="pill-btn bg-white text-cocoa text-sm !px-4"
                    aria-label="Reset rubric"
                  >
                    <RotateCcw size={15} strokeWidth={3} />
                  </button>
                </div>
                <div className="rounded-2xl border-2 border-dashed border-cocoa/30 bg-cream p-3 text-center">
                  <p className="text-xs font-bold text-cocoa-fade">
                    Pass threshold: a scenario scores <span className="text-cocoa">{PASS_THRESHOLD}</span> weighted
                    points to earn a <span className="text-aqua-deep">Pass</span> flag.
                  </p>
                </div>
                <p className="text-[11px] font-bold text-cocoa-fade">
                  Stored locally in your browser. Clearing site data resets the rubric.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
