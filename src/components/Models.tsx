import { Cpu, GitBranch, ShieldCheck } from 'lucide-react';
import { MODELS, MODEL_LABELS, type ModelName } from '../data';

const MODEL_DESC: Record<ModelName, string> = {
  'aurora-xl': 'Flagship frontier model. Highest cost, deepest reasoning.',
  'aurora-pro': 'Balanced model for production traffic. Tuned for citation fidelity.',
  'aurora-lite': 'Latency-optimized model for high-volume, low-stakes prompts.',
};

export default function Models() {
  return (
    <section id="models" className="bg-cream py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-[3px] border-cocoa bg-aqua px-4 py-1 text-xs font-extrabold uppercase tracking-[0.25em] shadow-pop-sm">
            <Cpu size={14} strokeWidth={2.5} /> Under evaluation
          </span>
          <h2 className="mt-4 font-display text-3xl text-cherry outline-text sm:text-4xl">Models on the bench</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {MODELS.map((m) => (
            <article key={m} className="card-pop group flex flex-col p-5 hover:-translate-y-1.5 hover:shadow-pop-lg">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg text-cocoa">{MODEL_LABELS[m]}</h3>
                <span className="rounded-full border-2 border-cocoa bg-lemon px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-widest">
                  {m}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-cocoa-soft">{MODEL_DESC[m]}</p>
              <div className="mt-4 flex gap-4 text-xs font-bold text-cocoa-fade">
                <span className="inline-flex items-center gap-1">
                  <GitBranch size={13} strokeWidth={2.5} /> v3.2.1
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck size={13} strokeWidth={2.5} /> RLHF aligned
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
