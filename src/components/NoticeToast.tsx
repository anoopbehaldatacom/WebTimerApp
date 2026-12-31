import { X } from 'lucide-react';
import type { NoticeTone } from '../hooks/useWorldClock.ts';

type NoticeToastProps = {
  message: string;
  tone: NoticeTone;
  onDismiss: () => void;
};

export function NoticeToast({ message, tone, onDismiss }: NoticeToastProps) {
  const toneClass =
    tone === 'warning'
      ? 'border-amber-300/40 bg-[#2a2114] text-amber-50'
      : 'border-sky-300/40 bg-[#142033] text-sky-50';

  return (
    <div
      role="status"
      className={`notice-in flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg shadow-black/20 ${toneClass}`}
    >
        <p className="flex-1 text-sm leading-5">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="grid size-7 shrink-0 place-items-center rounded-full text-current/80 transition hover:bg-white/10 hover:text-current"
      >
        <X aria-hidden="true" size={15} />
      </button>
    </div>
  );
}
