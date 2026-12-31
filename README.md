# World Clock

A single-page world clock. Choose a city, add up to nine clocks, and watch each location's local time update every second.

Times are calculated in the browser with `Intl.DateTimeFormat` and IANA time zone identifiers. The visitor's device clock is the reference, so daylight saving changes are applied automatically. The app does not call an external time API.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually http://localhost:5173.

## Production build

```bash
npm run build
npm run preview
```

## How to use it

- Auckland, New Zealand is added the first time you open the app.
- Search the country / city list, then choose **Add Clock**.
- The same city cannot be added twice. A short notification explains why.
- Nine clocks is the maximum. Remove one to add another.
- Each clock shows the local time, weekday, date, and current UTC offset.
- **Clear all** asks for confirmation, then removes every clock.
- If every clock is removed, an empty-state message is shown.
- The selected cities are saved in `localStorage` under `world-clock.locations` and restored on refresh. An empty dashboard stays empty after a refresh.

## Time zones and daylight saving

Offsets are read from `Intl` for the current instant. They are not stored as fixed numbers. A city observing daylight saving, such as Auckland, London, or New York, shows a different UTC offset in summer than in winter.

You can check that behaviour without the UI:

```bash
npm run verify
```

## Project layout

- `src/components` — header, city selector, clock grid, and cards
- `src/hooks/useWorldClock.ts` — one shared one-second timer, add/remove rules, and persistence
- `src/lib/formatClock.ts` — `Intl.DateTimeFormat` formatting
- `src/data/timezoneData.ts` — cities and IANA time zones
