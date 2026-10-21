import { MARQUEE_METRICS } from '../data';

export default function Marquee() {
  const items = [...MARQUEE_METRICS, ...MARQUEE_METRICS];
  return (
    <div className="overflow-hidden border-y-[3px] border-cocoa bg-cocoa py-3">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {items.map((metric, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-xl text-aqua outline-text [text-stroke-width:0.5px] sm:text-2xl">
              {metric}
            </span>
            <span className="text-lemon text-xl" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
