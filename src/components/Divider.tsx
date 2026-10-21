export function Divider({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden="true" className={flip ? 'rotate-180' : ''}>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-[44px] w-full fill-cream-dark">
        <path d="M0,30 C120,55 240,5 360,30 C480,55 600,5 720,30 C840,55 960,5 1080,30 C1200,55 1320,5 1440,30 L1440,60 L0,60 Z" />
      </svg>
    </div>
  );
}
