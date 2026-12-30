import type { Exercise } from '../../types/exercise';

interface TempoTimelineProps {
  tempo: Exercise['tempo'];
  breathing: string;
  timingMode?: Exercise['timingMode'];
  holdProfile?: Exercise['holdProfile'];
  intervalProfile?: Exercise['intervalProfile'];
}

interface TimelineSegment {
  key: string;
  sec: number;
  label: string;
  bg: string;
}

interface TimelineView {
  heading: string;
  summary: string;
  ariaLabel: string;
  segments: TimelineSegment[];
}

function buildTimelineView({
  tempo,
  timingMode = 'reps',
  holdProfile,
  intervalProfile,
}: Omit<TempoTimelineProps, 'breathing'>): TimelineView {
  if (timingMode === 'hold' && holdProfile) {
    const restSec = holdProfile.restSeconds ?? 0;
    const segments: TimelineSegment[] = [
      {
        key: 'hold',
        sec: holdProfile.holdSeconds,
        label: `Hold${holdProfile.roundsLabel ? ` (${holdProfile.roundsLabel})` : ''}`,
        bg: 'bg-teal-100 dark:bg-teal-950/70',
      },
      ...(restSec > 0 ? [{ key: 'rest', sec: restSec, label: 'Rest', bg: 'bg-surface-muted' }] : []),
    ];

    return {
      heading: 'Hold & Breathing',
      summary: `${holdProfile.holdSeconds}s hold${
        holdProfile.sidesLabel ? ` • ${holdProfile.sidesLabel}` : ''
      }`,
      ariaLabel: `Hold ${holdProfile.holdSeconds} seconds${
        holdProfile.roundsLabel ? ` (${holdProfile.roundsLabel})` : ''
      }${holdProfile.sidesLabel ? `, ${holdProfile.sidesLabel}` : ''}${
        restSec > 0 ? `, rest ${restSec} seconds` : ''
      }`,
      segments,
    };
  }

  if (timingMode === 'interval' && intervalProfile) {
    const restSec = intervalProfile.restSeconds;
    const roundsSuffix = intervalProfile.roundsLabel ? ` • ${intervalProfile.roundsLabel}` : '';
    const segments: TimelineSegment[] = [
      {
        key: 'work',
        sec: intervalProfile.workSeconds,
        label: 'Work',
        bg: 'bg-emerald-100 dark:bg-emerald-950/70',
      },
      ...(restSec > 0 ? [{ key: 'rest', sec: restSec, label: 'Rest', bg: 'bg-surface-muted' }] : []),
    ];

    return {
      heading: 'Interval & Breathing',
      summary:
        restSec > 0
          ? `${intervalProfile.workSeconds}s / ${restSec}s${roundsSuffix}`
          : `${intervalProfile.workSeconds}s work${roundsSuffix}`,
      ariaLabel: `Interval ${intervalProfile.workSeconds} seconds work${
        restSec > 0 ? `, ${restSec} seconds rest` : ''
      }${intervalProfile.roundsLabel ? `, ${intervalProfile.roundsLabel}` : ''}`,
      segments,
    };
  }

  return {
    heading: 'Tempo & Breathing',
    summary: `${tempo.eccentric}–${tempo.bottomPause}–${tempo.concentric}–${tempo.topPause}`,
    ariaLabel: `Tempo ${tempo.eccentric} seconds down, ${tempo.bottomPause} seconds pause, ${tempo.concentric} seconds up, ${tempo.topPause} seconds top`,
    segments: [
      { key: 'ecc', sec: tempo.eccentric, label: 'Down', bg: 'bg-sky-100 dark:bg-sky-950/70' },
      { key: 'bp', sec: tempo.bottomPause, label: 'Pause', bg: 'bg-amber-100 dark:bg-amber-950/70' },
      { key: 'con', sec: tempo.concentric, label: 'Up', bg: 'bg-emerald-100 dark:bg-emerald-950/70' },
      { key: 'tp', sec: tempo.topPause, label: 'Top', bg: 'bg-surface-muted' },
    ],
  };
}

export function TempoTimeline({
  tempo,
  breathing,
  timingMode = 'reps',
  holdProfile,
  intervalProfile,
}: TempoTimelineProps) {
  const { heading, summary, ariaLabel, segments } = buildTimelineView({
    tempo,
    timingMode,
    holdProfile,
    intervalProfile,
  });
  const total = Math.max(
    1,
    segments.reduce((sum, seg) => sum + seg.sec, 0),
  );

  return (
    <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
          {heading}
        </h2>
        <span className="font-mono text-[11px] font-bold text-ink tabular-nums text-right">
          {summary}
        </span>
      </div>

      <div
        className="flex w-full border-[1.5px] border-ink rounded-md overflow-hidden min-h-[56px] mb-3"
        role="img"
        aria-label={ariaLabel}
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
            <span className="font-mono text-[10px] text-ink-muted mt-0.5 text-center">
              {seg.label}
            </span>
          </div>
        ))}
      </div>

      <div className="px-3 py-2 bg-surface-muted border border-dashed border-line-strong rounded-md text-[13px] text-ink-muted">
        <strong className="text-ink">Breathing Cue:</strong> {breathing}
      </div>
    </section>
  );
}
