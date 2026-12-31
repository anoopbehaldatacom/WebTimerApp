import { useCallback, useEffect, useState } from 'react';
import { ClockGrid } from './components/ClockGrid.tsx';
import { ClockSelector } from './components/ClockSelector.tsx';
import { ConfirmDialog } from './components/ConfirmDialog.tsx';
import { Header } from './components/Header.tsx';
import { NoticeToast } from './components/NoticeToast.tsx';
import { useWorldClock } from './hooks/useWorldClock.ts';

export default function App() {
  const {
    now,
    clocks,
    locationIds,
    count,
    max,
    atLimit,
    notice,
    dismissNotice,
    addClock,
    removeClock,
    clearAll,
  } = useWorldClock();
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    if (!notice) {
      return;
    }
    const timeoutId = window.setTimeout(dismissNotice, 4200);
    return () => window.clearTimeout(timeoutId);
  }, [notice, dismissNotice]);

  const closeConfirm = useCallback(() => setConfirmOpen(false), []);
  const confirmClear = useCallback(() => {
    clearAll();
    setConfirmOpen(false);
  }, [clearAll]);

  return (
    <div className="min-h-screen font-sans text-slate-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
        <Header count={count} max={max} onClearAll={() => setConfirmOpen(true)} />
        <main className="flex flex-col gap-6">
          <ClockSelector addedIds={locationIds} atLimit={atLimit} onAdd={addClock} />
          {notice && <NoticeToast message={notice.message} tone={notice.tone} onDismiss={dismissNotice} />}
          <ClockGrid clocks={clocks} now={now} onRemove={removeClock} />
        </main>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Remove all clocks?"
        message="This clears every clock from the dashboard. You can add cities again afterwards."
        confirmLabel="Remove all"
        onConfirm={confirmClear}
        onCancel={closeConfirm}
      />
    </div>
  );
}
