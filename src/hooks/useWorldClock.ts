import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_LOCATION_ID,
  locationsById,
  locationIdSet,
  MAX_CLOCKS,
  STORAGE_KEY,
  type CityLocation,
} from '../data/timezoneData.ts';
import {
  addLocation,
  MAX_CLOCKS_MESSAGE,
  parseStoredLocations,
  removeLocation,
} from '../lib/clockList.ts';

export type NoticeTone = 'info' | 'warning';

export type Notice = {
  id: number;
  message: string;
  tone: NoticeTone;
};

function readInitialIds(): string[] {
  if (typeof localStorage === 'undefined') {
    return [DEFAULT_LOCATION_ID];
  }

  try {
    return parseStoredLocations(
      localStorage.getItem(STORAGE_KEY),
      locationIdSet,
      [DEFAULT_LOCATION_ID],
      MAX_CLOCKS,
    );
  } catch {
    return [DEFAULT_LOCATION_ID];
  }
}

export function useWorldClock() {
  const [now, setNow] = useState(() => new Date());
  const [locationIds, setLocationIds] = useState<string[]>(readInitialIds);
  const [notice, setNotice] = useState<Notice | null>(null);
  const idsRef = useRef(locationIds);
  const noticeSeq = useRef(0);
  const storageFailed = useRef(false);

  useEffect(() => {
    idsRef.current = locationIds;
  }, [locationIds]);

  useEffect(() => {
    let intervalId = 0;
    const tick = () => setNow(new Date());
    const delay = 1000 - (Date.now() % 1000);
    const timeoutId = window.setTimeout(() => {
      tick();
      intervalId = window.setInterval(tick, 1000);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  const showNotice = useCallback((message: string, tone: NoticeTone) => {
    noticeSeq.current += 1;
    setNotice({ id: noticeSeq.current, message, tone });
  }, []);

  const dismissNotice = useCallback(() => {
    setNotice(null);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(locationIds));
    } catch {
      if (!storageFailed.current) {
        storageFailed.current = true;
        showNotice('Clocks are working, but this browser blocked saving them.', 'warning');
      }
    }
  }, [locationIds, showNotice]);

  const addClock = useCallback(
    (id: string) => {
      const result = addLocation(idsRef.current, id, locationIdSet, MAX_CLOCKS);
      if (result.ok === false) {
        if (result.reason === 'duplicate') {
          const place = locationsById.get(id);
          const label = place ? `${place.country} – ${place.city}` : 'That city';
          showNotice(`${label} is already on your dashboard.`, 'info');
        } else if (result.reason === 'limit') {
          showNotice(MAX_CLOCKS_MESSAGE, 'warning');
        } else {
          showNotice('That city could not be added.', 'warning');
        }
        return;
      }

      idsRef.current = result.ids;
      setLocationIds(result.ids);
    },
    [showNotice],
  );

  const removeClock = useCallback((id: string) => {
    const next = removeLocation(idsRef.current, id);
    idsRef.current = next;
    setLocationIds(next);
  }, []);

  const clearAll = useCallback(() => {
    idsRef.current = [];
    setLocationIds([]);
  }, []);

  const clocks = useMemo(
    () =>
      locationIds
        .map((id) => locationsById.get(id))
        .filter((location): location is CityLocation => location !== undefined),
    [locationIds],
  );

  return {
    now,
    clocks,
    locationIds,
    count: locationIds.length,
    max: MAX_CLOCKS,
    atLimit: locationIds.length >= MAX_CLOCKS,
    notice,
    dismissNotice,
    addClock,
    removeClock,
    clearAll,
  };
}
