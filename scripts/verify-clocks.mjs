import assert from 'node:assert/strict';
import { locations, locationIdSet, DEFAULT_LOCATION_ID, MAX_CLOCKS } from '../src/data/timezoneData.ts';
import { formatClock } from '../src/lib/formatClock.ts';
import { addLocation, parseStoredLocations } from '../src/lib/clockList.ts';

const winter = new Date('2027-01-15T15:00:00Z');
const summer = new Date('2027-07-15T15:00:00Z');

function face(date, timeZone) {
  return formatClock(date, timeZone);
}

const aucklandWinter = face(winter, 'Pacific/Auckland');
assert.equal(aucklandWinter.time, '04:00:00');
assert.equal(aucklandWinter.weekday, 'Saturday');
assert.equal(aucklandWinter.date, '16 January 2027');
assert.equal(aucklandWinter.offset, 'UTC+13:00');

const aucklandSummer = face(summer, 'Pacific/Auckland');
assert.equal(aucklandSummer.time, '03:00:00');
assert.equal(aucklandSummer.offset, 'UTC+12:00');
assert.notEqual(aucklandWinter.offset, aucklandSummer.offset);

const newYorkWinter = face(winter, 'America/New_York');
const newYorkSummer = face(summer, 'America/New_York');
assert.equal(newYorkWinter.offset, 'UTC-05:00');
assert.equal(newYorkWinter.time, '10:00:00');
assert.equal(newYorkSummer.offset, 'UTC-04:00');
assert.equal(newYorkSummer.time, '11:00:00');

const londonWinter = face(winter, 'Europe/London');
const londonSummer = face(summer, 'Europe/London');
assert.equal(londonWinter.offset, 'UTC+00:00');
assert.equal(londonSummer.offset, 'UTC+01:00');
assert.equal(londonSummer.time, '16:00:00');

assert.equal(face(winter, 'Asia/Kolkata').offset, 'UTC+05:30');
assert.equal(face(summer, 'Asia/Kolkata').offset, 'UTC+05:30');
assert.equal(face(winter, 'Asia/Kolkata').time, '20:30:00');
assert.equal(face(winter, 'Asia/Kathmandu').offset, 'UTC+05:45');
assert.equal(face(winter, 'Australia/Adelaide').offset, 'UTC+10:30');
assert.equal(face(summer, 'Australia/Adelaide').offset, 'UTC+09:30');
assert.equal(face(summer, 'America/Phoenix').offset, 'UTC-07:00');
assert.equal(face(winter, 'America/Phoenix').offset, 'UTC-07:00');

assert.equal(face(winter, 'Not/AZone').time, '--:--:--');

const ids = new Set(locations.map((location) => location.id));
assert.equal(ids.size, locations.length, 'location ids must be unique');
assert.ok(locations.length >= 50, 'expected at least 50 cities');
assert.ok(locationIdSet.has(DEFAULT_LOCATION_ID));

for (const location of locations) {
  Intl.DateTimeFormat('en-US', { timeZone: location.timeZone }).format(winter);
  const clock = face(winter, location.timeZone);
  assert.match(clock.time, /^\d{2}:\d{2}:\d{2}$/);
  assert.match(clock.offset, /^UTC[+-]\d{2}:\d{2}$/);
}

const known = locationIdSet;
assert.deepEqual(parseStoredLocations(null, known, [DEFAULT_LOCATION_ID], MAX_CLOCKS), [DEFAULT_LOCATION_ID]);
assert.deepEqual(parseStoredLocations('[]', known, [DEFAULT_LOCATION_ID], MAX_CLOCKS), []);
assert.deepEqual(
  parseStoredLocations('["gb-london","bad","gb-london","in-mumbai"]', known, [DEFAULT_LOCATION_ID], MAX_CLOCKS),
  ['gb-london', 'in-mumbai'],
);
assert.deepEqual(parseStoredLocations('{', known, [DEFAULT_LOCATION_ID], MAX_CLOCKS), [DEFAULT_LOCATION_ID]);

const first = addLocation([], 'in-new-delhi', known, MAX_CLOCKS);
assert.equal(first.ok, true);
const duplicate = addLocation(first.ids, 'in-new-delhi', known, MAX_CLOCKS);
assert.equal(duplicate.ok, false);
assert.equal(duplicate.reason, 'duplicate');

let current = [];
const sample = ['nz-auckland', 'in-mumbai', 'gb-london', 'us-new-york', 'jp-tokyo', 'fr-paris', 'ae-dubai', 'sg-singapore', 'de-berlin'];
for (const id of sample) {
  const result = addLocation(current, id, known, MAX_CLOCKS);
  assert.equal(result.ok, true);
  current = result.ids;
}
const limited = addLocation(current, 'au-sydney', known, MAX_CLOCKS);
assert.equal(limited.ok, false);
assert.equal(limited.reason, 'limit');

const sameInstant = new Date();
const london = face(sameInstant, 'Europe/London').time;
const delhi = face(sameInstant, 'Asia/Kolkata').time;
assert.notEqual(london, delhi);

console.log(`Verified ${locations.length} cities, daylight saving offsets, and the 9-clock limit.`);
