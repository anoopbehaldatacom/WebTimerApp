import { Globe, Trash } from 'lucide-react';

type HeaderProps = {
  count: number;
  max: number;
  onClearAll: () => void;
};

export function Header({ count, max, onClearAll }: HeaderProps) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-300/30">
          <Globe aria-hidden="true" size={22} />
        </span>
        <div>
          <h1 className="text-3xl font-semibold tracking-[0.08em] text-white sm:text-4xl sm:tracking-[0.16em]">
            WORLD CLOCK
          </h1>
          <p className="mt-1 text-sm text-slate-300 sm:text-base">Explore time around the world</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <p
          className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm tabular-nums text-slate-200"
          aria-live="polite"
        >
          <span className="font-semibold text-white">{count}</span>
          <span className="text-slate-400"> / {max} clocks</span>
        </p>
        <button
          type="button"
          onClick={onClearAll}
          disabled={count === 0}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 text-sm font-medium text-slate-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Trash aria-hidden="true" size={16} />
          Clear all
        </button>
      </div>
    </header>
  );
}
