import { Clock } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CityLocation } from '../data/timezoneData.ts';
import { accentAt } from '../lib/cardAccents.ts';
import { formatClock } from '../lib/formatClock.ts';
import { ClockCard } from './ClockCard.tsx';

type ClockGridProps = {
  clocks: readonly CityLocation[];
  now: Date;
  onRemove: (id: string) => void;
};

export function ClockGrid({ clocks, now, onRemove }: ClockGridProps) {
  const [leavingIds, setLeavingIds] = useState<string[]>([]);
  const leavingRef = useRef(new Set<string>());
  const timeouts = useRef<number[]>([]);

  useEffect(() => {
    const pending = timeouts.current;
    return () => {
      for (const timeoutId of pending) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  function requestRemove(id: string) {
    if (leavingRef.current.has(id)) {
      return;
    }
    leavingRef.current.add(id);
    setLeavingIds([...leavingRef.current]);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeoutId = window.setTimeout(() => {
      leavingRef.current.delete(id);
      setLeavingIds([...leavingRef.current]);
      onRemove(id);
    }, reduceMotion ? 0 : 180);
    timeouts.current.push(timeoutId);
  }

  if (clocks.length === 0) {
    return (
      <section
        aria-label="World clocks"
        className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-6 py-16 text-center"
      >
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-sky-400/10 text-sky-300">
          <Clock aria-hidden="true" size={22} />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-white">No clocks yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
          Choose a city and add a clock to get started.
        </p>
      </section>
    );
  }

  return (
    <section aria-label="World clocks">
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {clocks.map((location, index) => (
          <li key={location.id} className="flex">
            <ClockCard
              location={location}
              face={formatClock(now, location.timeZone)}
              accent={accentAt(index)}
              leaving={leavingIds.includes(location.id)}
              onRemove={requestRemove}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
