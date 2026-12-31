import { Check, ChevronDown, Plus, Search } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  DEFAULT_LOCATION_ID,
  locationLabel,
  locations,
  REGIONS,
  type CityLocation,
  type Region,
} from '../data/timezoneData.ts';
import { MAX_CLOCKS_MESSAGE } from '../lib/clockList.ts';

type ClockSelectorProps = {
  addedIds: readonly string[];
  atLimit: boolean;
  onAdd: (id: string) => void;
};

type GroupedLocation = {
  region: Region;
  items: { location: CityLocation; index: number }[];
};

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase();
}

export function ClockSelector({ addedIds, atLimit, onAdd }: ClockSelectorProps) {
  const [selectedId, setSelectedId] = useState(DEFAULT_LOCATION_ID);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const added = useMemo(() => new Set(addedIds), [addedIds]);
  const selected = locations.find((location) => location.id === selectedId) ?? locations[0];

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    if (!needle) {
      return locations;
    }
    return locations.filter((location) =>
      normalize(`${location.country} ${location.city} ${location.timeZone} ${location.region}`).includes(
        needle,
      ),
    );
  }, [query]);

  const grouped = useMemo(() => {
    const groups: GroupedLocation[] = [];
    let index = 0;
    for (const region of REGIONS) {
      const items = filtered
        .filter((location) => location.region === region)
        .map((location) => ({ location, index: index++ }));
      if (items.length > 0) {
        groups.push({ region, items });
      }
    }
    return groups;
  }, [filtered]);

  const flat = useMemo(() => grouped.flatMap((group) => group.items), [grouped]);
  const safeIndex = flat.length === 0 ? 0 : Math.min(activeIndex, flat.length - 1);
  const activeId = flat[safeIndex]?.location.id;

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const node = document.getElementById(`${listId}-${activeId ?? 'none'}`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [activeId, listId, open]);

  function choose(id: string) {
    setSelectedId(id);
    setOpen(false);
    setQuery('');
  }

  function toggle() {
    if (open) {
      setOpen(false);
      return;
    }
    setQuery('');
    const index = locations.findIndex((location) => location.id === selectedId);
    setActiveIndex(index >= 0 ? index : 0);
    setOpen(true);
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(flat.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(Math.max(flat.length - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const location = flat[safeIndex]?.location;
      if (location) {
        choose(location.id);
      }
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
  }

  return (
    <section className="relative z-20 rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-xl shadow-black/20 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1" ref={rootRef}>
          <label id="country-city-label" className="mb-2 block text-sm font-medium text-slate-200">
            Country / City
          </label>
          <button
            type="button"
            className="flex h-12 w-full items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 px-3 text-left text-sm text-white transition hover:border-sky-300/40 focus-visible:border-sky-300"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-labelledby="country-city-label"
            onClick={toggle}
          >
            <span className="min-w-0 flex-1 truncate">
              {selected ? locationLabel(selected) : 'Choose a city'}
            </span>
            <ChevronDown
              aria-hidden="true"
              size={18}
              className={`shrink-0 text-slate-400 transition ${open ? 'rotate-180' : ''}`}
            />
          </button>

          {open && (
            <div className="relative">
              <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-[#10182d] shadow-2xl shadow-black/40">
                <div className="flex items-center gap-2 border-b border-white/10 px-3">
                  <Search aria-hidden="true" size={16} className="shrink-0 text-slate-400" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setActiveIndex(0);
                    }}
                    onKeyDown={onSearchKeyDown}
                    placeholder="Search country, city, or time zone"
                    aria-label="Search cities"
                    aria-controls={listId}
                    aria-activedescendant={activeId ? `${listId}-${activeId}` : undefined}
                    className="h-11 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>
                <ul id={listId} role="listbox" aria-labelledby="country-city-label" className="max-h-72 overflow-auto py-1">
                  {flat.length === 0 ? (
                    <li className="px-3 py-6 text-center text-sm text-slate-400">No cities match your search.</li>
                  ) : (
                    grouped.map((group) => (
                      <li key={group.region}>
                        <p className="sticky top-0 bg-[#10182d]/95 px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
                          {group.region}
                        </p>
                        <ul>
                          {group.items.map(({ location, index }) => {
                            const isActive = index === safeIndex;
                            const isSelected = location.id === selectedId;
                            const isAdded = added.has(location.id);
                            return (
                              <li key={location.id}>
                                <button
                                  type="button"
                                  id={`${listId}-${location.id}`}
                                  role="option"
                                  aria-selected={isSelected}
                                  onMouseEnter={() => setActiveIndex(index)}
                                  onClick={() => choose(location.id)}
                                  className={`flex w-full items-center gap-3 px-3 py-2 text-left ${
                                    isActive ? 'bg-sky-400/15' : 'hover:bg-white/5'
                                  }`}
                                >
                                  <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm text-white">
                                      {location.country} – {location.city}
                                    </span>
                                    <span className="block truncate text-xs text-slate-400">{location.timeZone}</span>
                                  </span>
                                  {isAdded && (
                                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                                      Added
                                    </span>
                                  )}
                                  {isSelected && <Check aria-hidden="true" size={16} className="shrink-0 text-sky-300" />}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            if (selected && !atLimit) {
              onAdd(selected.id);
            }
          }}
          disabled={atLimit || !selected}
          className={`inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition sm:w-auto ${
            atLimit || !selected
              ? 'cursor-not-allowed bg-slate-700 text-slate-400'
              : 'bg-gradient-to-r from-sky-400 to-violet-400 text-slate-950 shadow-lg shadow-sky-950/30 hover:brightness-110'
          }`}
        >
          <Plus aria-hidden="true" size={18} />
          Add Clock
        </button>
      </div>

      <p className="mt-3 text-sm text-slate-400">
        Times use your device clock and each city's time zone, including daylight saving.
      </p>
      {atLimit && (
        <p className="mt-2 text-sm font-medium text-amber-200" role="status">
          {MAX_CLOCKS_MESSAGE}
        </p>
      )}
    </section>
  );
}
