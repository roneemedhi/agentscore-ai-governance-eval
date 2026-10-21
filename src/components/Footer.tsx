import { Gauge, Github, ShieldCheck, FileCheck2, Scale } from 'lucide-react';

export default function Footer() {
  const links = [
    { icon: Scale, label: 'Rubric Builder', href: '#rubric' },
    { icon: FileCheck2, label: 'Golden Set Log', href: '#golden-set' },
    { icon: ShieldCheck, label: 'Metrics', href: '#metrics' },
  ];
  return (
    <footer className="relative bg-cocoa pt-12 text-cream">
      <div aria-hidden="true" className="checkerboard h-4 w-full border-y-[3px] border-cocoa opacity-90" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-lemon bg-aqua text-cocoa shadow-[3px_3px_0_0_#FF4FA3]">
              <Gauge size={26} strokeWidth={2.5} />
            </span>
            <div className="leading-none">
              <p className="font-display text-2xl text-aqua">AgentScore</p>
              <p className="mt-1 text-[10px] font-extrabold tracking-[0.4em] text-cream/60">ALIGNMENT LAB</p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm font-semibold text-cream/75">
            A local-first evaluation dashboard for AI Product Owners. Score frontier models, log golden-set
            scenarios, and watch alignment move — all in the browser.
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-cream/30 bg-cocoa-soft text-cream transition-all hover:-translate-y-0.5 hover:border-aqua hover:text-aqua"
          >
            <Github size={19} strokeWidth={2.5} />
          </a>
        </div>
        <div>
          <h3 className="font-display text-lg text-tangerine">Dashboard</h3>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            {links.map(({ icon: Icon, label, href }) => (
              <li key={href}>
                <a href={href} className="inline-flex items-center gap-2 text-cream/75 transition-colors hover:text-aqua">
                  <Icon size={15} strokeWidth={2.5} /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-hot-pink">How it works</h3>
          <ol className="mt-4 space-y-2 text-sm font-semibold text-cream/75">
            <li>1. Build the judge rubric with weighted sliders.</li>
            <li>2. Log golden-set scenarios and review flags.</li>
            <li>3. Run an evaluation sync to refresh metrics.</li>
          </ol>
        </div>
      </div>
      <div className="border-t border-cream/15 py-5 text-center text-sm font-bold text-cream/60">
        <p className="font-display text-base text-cream/85">Judge alignment. Ship with confidence.</p>
        <p className="mt-1">© 2026 AgentScore Alignment Lab. Configuration stored locally — no data leaves the browser.</p>
      </div>
    </footer>
  );
}
