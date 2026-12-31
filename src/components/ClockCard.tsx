import { X } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { CityLocation } from '../data/timezoneData.ts';
import type { CardAccent } from '../lib/cardAccents.ts';
import type { ClockFace } from '../lib/formatClock.ts';

type ClockCardProps = {
  location: CityLocation;
  face: ClockFace;
  accent: CardAccent;
  leaving: boolean;
  onRemove: (id: string) => void;
};

export function ClockCard({ location, face, accent, leaving, onRemove }: ClockCardProps) {
  const style = {
    borderColor: accent.border,
    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.05), 0 18px 40px rgba(0,0,0,0.28)`,
    backgroundImage: `linear-gradient(165deg, ${accent.glow}, rgba(17, 24, 42, 0.55) 34%, rgba(10, 14, 28, 0.92) 100%)`,
  } satisfies CSSProperties;

  return (
    <article
      className={`clock-card relative flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-slate-950/80 p-5 transition duration-200 hover:-translate-y-1 ${
        leaving ? 'is-leaving' : ''
      }`}
      style={style}
      data-clock-id={location.id}
      aria-label={`${location.city}, ${location.country}`}
    >
      <span className="absolute inset-x-0 top-0 h-1" style={{ background: accent.text }} aria-hidden="true" />
      <button
        type="button"
        onClick={() => onRemove(location.id)}
        aria-label={`Remove ${location.city}, ${location.country}`}
        className="absolute top-4 right-4 grid size-8 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
      >
        <X aria-hidden="true" size={16} />
      </button>

      <div className="pr-10">
        <p className="text-[13px] font-semibold tracking-[0.18em] uppercase" style={{ color: accent.text }}>
          {location.city}
        </p>
        <p className="mt-1 text-sm text-slate-300">{location.country}</p>
      </div>

      <p className="mt-6 font-clock text-4xl leading-none tracking-[0.06em] text-white tabular-nums sm:text-[2.65rem]">
        {face.time}
      </p>

      <div className="mt-auto pt-6">
        <p className="text-sm font-medium text-slate-100">{face.weekday}</p>
        <p className="mt-0.5 text-sm text-slate-400">{face.date}</p>
        <p
          className="mt-4 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide tabular-nums"
          style={{ color: accent.text, backgroundColor: accent.glow }}
        >
          {face.offset}
        </p>
      </div>
    </article>
  );
}
