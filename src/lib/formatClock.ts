export type ClockFace = {
  time: string;
  weekday: string;
  date: string;
  offset: string;
};

const UNAVAILABLE_CLOCK: ClockFace = {
  time: '--:--:--',
  weekday: 'Unavailable',
  date: 'This time zone could not be formatted',
  offset: 'UTC',
};

const PART_KEYS = ['hour', 'minute', 'second', 'weekday', 'day', 'month', 'year'] as const;
type PartKey = (typeof PART_KEYS)[number];

function readParts(date: Date, timeZone: string): Record<PartKey, string> {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hourCycle: 'h23',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const values = new Map<string, string>();
  for (const part of formatter.formatToParts(date)) {
    values.set(part.type, part.value);
  }

  const result = {} as Record<PartKey, string>;
  for (const key of PART_KEYS) {
    const value = values.get(key);
    if (!value) {
      throw new Error(`Missing ${key} for ${timeZone}`);
    }
    result[key] = value;
  }

  if (result.hour === '24') {
    result.hour = '00';
  }

  result.hour = result.hour.padStart(2, '0');
  result.minute = result.minute.padStart(2, '0');
  result.second = result.second.padStart(2, '0');
  return result;
}

function offsetFromZonedParts(date: Date, timeZone: string): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const values = new Map<string, string>();
  for (const part of formatter.formatToParts(date)) {
    values.set(part.type, part.value);
  }

  const year = Number(values.get('year'));
  const month = Number(values.get('month'));
  const day = Number(values.get('day'));
  let hour = Number(values.get('hour'));
  const minute = Number(values.get('minute'));
  const second = Number(values.get('second'));

  if ([year, month, day, hour, minute, second].some((value) => Number.isNaN(value))) {
    throw new Error(`Incomplete offset parts for ${timeZone}`);
  }

  if (hour === 24) {
    hour = 0;
  }

  const zonedAsUtc = Date.UTC(year, month - 1, day, hour, minute, second);
  const offsetMinutes = Math.round((zonedAsUtc - date.getTime()) / 60000);
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const absolute = Math.abs(offsetMinutes);
  const hours = String(Math.floor(absolute / 60)).padStart(2, '0');
  const minutes = String(absolute % 60).padStart(2, '0');
  return `UTC${sign}${hours}:${minutes}`;
}

export function formatUtcOffset(date: Date, timeZone: string): string {
  const raw = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'longOffset',
  })
    .formatToParts(date)
    .find((part) => part.type === 'timeZoneName')?.value;

  const match = raw?.match(/([+-])(\d{1,2})(?::(\d{2}))?/);
  if (match) {
    const hours = match[2].padStart(2, '0');
    const minutes = (match[3] ?? '00').padStart(2, '0');
    return `UTC${match[1]}${hours}:${minutes}`;
  }

  if (raw === 'GMT' || raw === 'UTC') {
    return 'UTC+00:00';
  }

  return offsetFromZonedParts(date, timeZone);
}

export function formatClock(date: Date, timeZone: string): ClockFace {
  try {
    const parts = readParts(date, timeZone);
    return {
      time: `${parts.hour}:${parts.minute}:${parts.second}`,
      weekday: parts.weekday,
      date: `${parts.day} ${parts.month} ${parts.year}`,
      offset: formatUtcOffset(date, timeZone),
    };
  } catch {
    return UNAVAILABLE_CLOCK;
  }
}
