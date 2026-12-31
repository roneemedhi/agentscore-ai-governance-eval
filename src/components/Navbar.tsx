import { useEffect, useState } from 'react';
import { Menu, X, Gauge } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { label: 'Rubric', href: '#rubric' },
  { label: 'Golden Set', href: '#golden-set' },
  { label: 'Metrics', href: '#metrics' },
  { label: 'Models', href: '#models' },
];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 group">
      <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-cocoa bg-aqua shadow-pop-sm transition-transform duration-200 group-hover:-rotate-12">
        <Gauge size={22} strokeWidth={2.5} className="text-cocoa" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl text-cocoa outline-text [text-stroke-width:0.5px] sm:text-2xl">
          AgentScore
        </span>
        <span className="text-[9px] font-extrabold tracking-[0.35em] text-cocoa-fade">
          ALIGNMENT LAB
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled ? 'bg-cream/95 shadow-[0_3px_0_0_#3a2318] backdrop-blur' : 'bg-cream/80 backdrop-blur-sm'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
          <div className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-wider text-cocoa transition-colors hover:bg-aqua/40"
              >
                {link.label}
              </a>
            ))}
            <span className="ml-3"><ThemeToggle /></span>
            <a href="#metrics" className="pill-btn ml-3 bg-cherry text-white text-sm !px-5 !py-2.5">
              Run Eval
            </a>
          </div>
          <span className="lg:hidden"><ThemeToggle /></span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-cocoa bg-aqua shadow-pop-sm lg:hidden"
          >
            {open ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
          </button>
        </nav>
        {open && (
          <div className="border-t-[3px] border-cocoa bg-cream px-4 pb-5 pt-2 lg:hidden">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-base font-extrabold uppercase tracking-wider hover:bg-aqua/40"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#metrics"
              onClick={() => setOpen(false)}
              className="pill-btn mt-2 w-full bg-cherry text-white"
            >
              Run Eval
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
