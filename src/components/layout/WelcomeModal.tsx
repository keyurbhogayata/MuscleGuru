import { useEffect, useRef, useState } from 'react';

interface WelcomeModalProps {
  open: boolean;
  onClose: (dontShowAgain: boolean) => void;
}

export function WelcomeModal({ open, onClose }: WelcomeModalProps) {
  const [dontShow, setDontShow] = useState(true);
  const startBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      startBtnRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose(dontShow);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, dontShow, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 dark:bg-black/65 backdrop-blur-[3px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(dontShow);
      }}
    >
      <div className="w-full max-w-[520px] bg-surface border-[1.5px] border-ink rounded-[14px] shadow-[0_24px_60px_rgba(15,23,42,0.18),6px_6px_0_rgba(15,23,42,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55),6px_6px_0_rgba(0,0,0,0.45)] overflow-hidden">
        <div className="px-4 py-3 border-b border-line flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold text-ink-subtle tracking-wider">
            WELCOME TO MUSCLEGURU
          </span>
          <button
            type="button"
            onClick={() => onClose(dontShow)}
            aria-label="Close welcome dialog"
            className="w-7 h-7 rounded-md border border-line-strong bg-surface font-mono font-bold text-sm cursor-pointer hover:bg-surface-muted"
          >
            ×
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <span className="inline-flex px-2.5 py-0.5 rounded-full border border-line-strong bg-surface-muted font-mono text-[11px] font-bold text-ink-muted mb-3">
            Free forever • No login • No videos
          </span>
          <h2 id="welcome-title" className="text-[26px] sm:text-[28px] font-bold tracking-tight leading-[1.12] text-ink mb-2">
            Tap a muscle. Learn the exact form.
          </h2>
          <p className="text-[15px] text-ink-muted leading-relaxed mb-4">
            Interactive anatomy guides with step-by-step pose diagrams, muscle activation charts, and researched coaching cues — fast, lightweight, and free for everyone.
          </p>

          <div className="flex flex-col gap-2 mb-5">
            {[
              { n: '1', text: 'Click or tap any muscle on the full-screen Front / Back diagram.' },
              { n: '2', text: 'Toggle between Clean Vector (default) and Detailed Anatomy plates.' },
              { n: '3', text: 'Follow the step-by-step guide, form checklist, tempo bar & mistake fixes.' },
            ].map((step) => (
              <div
                key={step.n}
                className="flex items-center gap-2.5 px-3 py-2 border border-dashed border-line-strong rounded-md bg-surface-muted/70 text-[13px] text-ink-muted"
              >
                <span className="w-5 h-5 rounded-full bg-ink text-ink-inverse font-mono text-[11px] grid place-items-center shrink-0">
                  {step.n}
                </span>
                <span>{step.text}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <label className="inline-flex items-center gap-2 text-xs text-ink-subtle cursor-pointer">
              <input
                type="checkbox"
                checked={dontShow}
                onChange={(e) => setDontShow(e.target.checked)}
                className="accent-ink"
              />
              Don't show automatically next time
            </label>
            <button
              ref={startBtnRef}
              type="button"
              onClick={() => onClose(dontShow)}
              className="px-4 py-2 rounded-md border-[1.5px] border-ink bg-ink text-ink-inverse text-[13px] font-semibold shadow-[2px_2px_0_rgba(15,23,42,0.25)] dark:shadow-[2px_2px_0_rgba(0,0,0,0.45)] hover:opacity-90 cursor-pointer"
            >
              Start Exploring Map →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
