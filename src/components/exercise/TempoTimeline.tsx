import type { Exercise } from '../../types/exercise';

interface TempoTimelineProps {
  tempo: Exercise['tempo'];
  breathing: string;
  timingMode?: Exercise['timingMode'];
  holdProfile?: Exercise['holdProfile'];
  intervalProfile?: Exercise['intervalProfile'];
}

export function TempoTimeline({
  tempo,
  breathing,
  timingMode = 'reps',
  holdProfile,
  intervalProfile,
}: TempoTimelineProps) {
  if (timingMode === 'hold' && holdProfile) {
    const restSec = holdProfile.restSeconds ?? 0;
    const total = Math.max(1, holdProfile.holdSeconds + restSec);
    const holdLabel = `Hold${holdProfile.roundsLabel ? ` (${holdProfile.roundsLabel})` : ''}`;
    const summary = `${holdProfile.holdSeconds}s hold${
      holdProfile.sidesLabel ? ` • ${holdProfile.sidesLabel}` : ''
    }`;
    const ariaLabel = `Hold ${holdProfile.holdSeconds} seconds${
      holdProfile.roundsLabel ? ` (${holdProfile.roundsLabel})` : ''
    }${holdProfile.sidesLabel ? `, ${holdProfile.sidesLabel}` : ''}${
      restSec > 0 ? `, rest ${restSec} seconds` : ''
    }`;

    return (
      <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Hold &amp; Breathing
          </h2>
          <span className="font-mono text-[11px] font-bold text-ink tabular-nums">
            {summary}
          </span>
        </div>

        <div
          className="flex w-full border-[1.5px] border-ink rounded-md overflow-hidden min-h-[56px] mb-3"
          role="img"
          aria-label={ariaLabel}
        >
          <div
            className={`bg-teal-100 dark:bg-teal-950/70 flex flex-col items-center justify-center px-1.5 py-2 min-w-[54px] ${
              restSec > 0 ? 'border-r border-ink' : ''
            }`}
            style={{ flexGrow: Math.max(1, (holdProfile.holdSeconds / total) * 10) }}
          >
            <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
              {holdProfile.holdSeconds}s
            </span>
            <span className="font-mono text-[10px] text-ink-muted mt-0.5">{holdLabel}</span>
          </div>
          {restSec > 0 && (
            <div
              className="bg-surface-muted flex flex-col items-center justify-center px-1.5 py-2 min-w-[54px]"
              style={{ flexGrow: Math.max(1, (restSec / total) * 10) }}
            >
              <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
                {restSec}s
              </span>
              <span className="font-mono text-[10px] text-ink-muted mt-0.5">Rest</span>
            </div>
          )}
        </div>

        <div className="px-3 py-2 bg-surface-muted border border-dashed border-line-strong rounded-md text-[13px] text-ink-muted">
          <strong className="text-ink">Breathing Cue:</strong> {breathing}
        </div>
      </section>
    );
  }

  if (timingMode === 'interval' && intervalProfile) {
    const restSec = intervalProfile.restSeconds;
    const total = Math.max(1, intervalProfile.workSeconds + restSec);
    const summary = `${intervalProfile.workSeconds}s / ${restSec}s${
      intervalProfile.roundsLabel ? ` • ${intervalProfile.roundsLabel}` : ''
    }`;
    const ariaLabel = `Interval ${intervalProfile.workSeconds} seconds work${
      restSec > 0 ? `, ${restSec} seconds rest` : ''
    }${intervalProfile.roundsLabel ? `, ${intervalProfile.roundsLabel}` : ''}`;

    return (
      <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Interval &amp; Breathing
          </h2>
          <span className="font-mono text-[11px] font-bold text-ink tabular-nums">
            {summary}
          </span>
        </div>

        <div
          className="flex w-full border-[1.5px] border-ink rounded-md overflow-hidden min-h-[56px] mb-3"
          role="img"
          aria-label={ariaLabel}
        >
          <div
            className={`bg-emerald-100 dark:bg-emerald-950/70 flex flex-col items-center justify-center px-1.5 py-2 min-w-[54px] ${
              restSec > 0 ? 'border-r border-ink' : ''
            }`}
            style={{ flexGrow: Math.max(1, (intervalProfile.workSeconds / total) * 10) }}
          >
            <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
              {intervalProfile.workSeconds}s
            </span>
            <span className="font-mono text-[10px] text-ink-muted mt-0.5">Work</span>
          </div>
          {restSec > 0 && (
            <div
              className="bg-surface-muted flex flex-col items-center justify-center px-1.5 py-2 min-w-[54px]"
              style={{ flexGrow: Math.max(1, (restSec / total) * 10) }}
            >
              <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
                {restSec}s
              </span>
              <span className="font-mono text-[10px] text-ink-muted mt-0.5">Rest</span>
            </div>
          )}
        </div>

        <div className="px-3 py-2 bg-surface-muted border border-dashed border-line-strong rounded-md text-[13px] text-ink-muted">
          <strong className="text-ink">Breathing Cue:</strong> {breathing}
        </div>
      </section>
    );
  }

  const total = Math.max(1, tempo.eccentric + tempo.bottomPause + tempo.concentric + tempo.topPause);
  const segments = [
    { key: 'ecc', sec: tempo.eccentric, label: 'Down', bg: 'bg-sky-100 dark:bg-sky-950/70' },
    { key: 'bp', sec: tempo.bottomPause, label: 'Pause', bg: 'bg-amber-100 dark:bg-amber-950/70' },
    { key: 'con', sec: tempo.concentric, label: 'Up', bg: 'bg-emerald-100 dark:bg-emerald-950/70' },
    { key: 'tp', sec: tempo.topPause, label: 'Top', bg: 'bg-surface-muted' },
  ];

  return (
    <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
          Tempo &amp; Breathing
        </h2>
        <span className="font-mono text-[11px] font-bold text-ink tabular-nums">
          {tempo.eccentric}–{tempo.bottomPause}–{tempo.concentric}–{tempo.topPause}
        </span>
      </div>

      <div
        className="flex w-full border-[1.5px] border-ink rounded-md overflow-hidden min-h-[56px] mb-3"
        role="img"
        aria-label={`Tempo ${tempo.eccentric} seconds down, ${tempo.bottomPause} seconds pause, ${tempo.concentric} seconds up, ${tempo.topPause} seconds top`}
      >
        {segments.map((seg, idx) => (
          <div
            key={seg.key}
            className={`${seg.bg} flex flex-col items-center justify-center px-1.5 py-2 min-w-[54px] ${
              idx < segments.length - 1 ? 'border-r border-ink' : ''
            }`}
            style={{ flexGrow: Math.max(1, (seg.sec / total) * 10) }}
          >
            <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
              {seg.sec}s
            </span>
            <span className="font-mono text-[10px] text-ink-muted mt-0.5">{seg.label}</span>
          </div>
        ))}
      </div>

      <div className="px-3 py-2 bg-surface-muted border border-dashed border-line-strong rounded-md text-[13px] text-ink-muted">
        <strong className="text-ink">Breathing Cue:</strong> {breathing}
      </div>
    </section>
  );
}
