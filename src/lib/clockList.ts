export const MAX_CLOCKS_MESSAGE =
  'Maximum of 9 clocks reached. Remove a clock to add another.';

export type AddFailure = 'duplicate' | 'limit' | 'unknown';

export type AddResult =
  | { ok: true; ids: string[] }
  | { ok: false; reason: AddFailure };

export function addLocation(
  ids: readonly string[],
  id: string,
  knownIds: ReadonlySet<string>,
  max: number,
): AddResult {
  if (!knownIds.has(id)) {
    return { ok: false, reason: 'unknown' };
  }
  if (ids.includes(id)) {
    return { ok: false, reason: 'duplicate' };
  }
  if (ids.length >= max) {
    return { ok: false, reason: 'limit' };
  }
  return { ok: true, ids: [...ids, id] };
}

export function removeLocation(ids: readonly string[], id: string): string[] {
  return ids.filter((item) => item !== id);
}

export function parseStoredLocations(
  raw: string | null,
  knownIds: ReadonlySet<string>,
  fallback: readonly string[],
  max: number,
): string[] {
  if (raw === null) {
    return [...fallback];
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [...fallback];
    }

    const ids: string[] = [];
    for (const item of parsed) {
      if (typeof item === 'string' && knownIds.has(item) && !ids.includes(item)) {
        ids.push(item);
      }
      if (ids.length >= max) {
        break;
      }
    }
    return ids;
  } catch {
    return [...fallback];
  }
}
