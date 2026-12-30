import { useEffect, useState } from 'react';
import type { DrawingMode, Exercise } from '../../types/exercise';
import { VectorPoseFrame } from './VectorPoseFrame';

interface DrawingViewerProps {
  exercise: Exercise;
  mode: DrawingMode;
  onModeChange: (mode: DrawingMode) => void;
}

export function DrawingViewer({ exercise, mode, onModeChange }: DrawingViewerProps) {
  const [vectorLayout, setVectorLayout] = useState<'all' | 'single'>('all');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setActiveStepIdx(0);
    setImgFailed(false);
  }, [exercise.slug]);

  const frames = exercise.vectorFrames;
  const visibleFrames = vectorLayout === 'single' ? [frames[activeStepIdx] ?? frames[0]] : frames;

  return (
    <section
      className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]"
      aria-label="Exercise drawing viewer"
    >
      <div className="flex items-center justify-between gap-2.5 flex-wrap mb-3">
        <div
          className="inline-flex p-[3px] bg-surface-muted border border-line-strong rounded-full gap-0.5"
          role="tablist"
          aria-label="Drawing style toggle"
        >
          <button
            role="tab"
            type="button"
            aria-selected={mode === 'vector'}
            onClick={() => onModeChange('vector')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition ${
              mode === 'vector' ? 'bg-ink text-ink-inverse shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Clean Vector
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={mode === 'anatomy'}
            onClick={() => onModeChange('anatomy')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition ${
              mode === 'anatomy' ? 'bg-ink text-ink-inverse shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Detailed Anatomy
          </button>
        </div>

        {mode === 'vector' ? (
          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setVectorLayout('all')}
              className={`px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer transition ${
                vectorLayout === 'all'
                  ? 'bg-ink border-ink text-ink-inverse'
                  : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              All Frames
            </button>
            <button
              type="button"
              onClick={() => setVectorLayout('single')}
              className={`px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer transition ${
                vectorLayout === 'single'
                  ? 'bg-ink border-ink text-ink-inverse'
                  : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              Step View
            </button>
          </div>
        ) : (
          <span className="font-mono text-[11px] text-ink-subtle">Preference saved locally</span>
        )}
      </div>

      {mode === 'vector' ? (
        <>
          <div
            className={`grid gap-2.5 ${
              vectorLayout === 'single'
                ? 'grid-cols-1'
                : 'grid-cols-1 sm:grid-cols-3'
            }`}
          >
            {visibleFrames.map((frame) => {
              const realIdx = frames.findIndex((f) => f.id === frame.id);
              const isSelected = vectorLayout === 'single' || realIdx === activeStepIdx;
              return (
                <div
                  key={frame.id}
                  onClick={() => setActiveStepIdx(realIdx)}
                  className={`drafting-grid rounded-md overflow-hidden flex flex-col cursor-pointer transition ${
                    isSelected ? 'border-2 border-ink' : 'border border-line-strong hover:border-ink'
                  }`}
                >
                  <div className="px-2.5 py-1.5 border-b border-line bg-surface-muted/95 flex items-center justify-between gap-2 font-mono text-[10.5px] font-bold whitespace-nowrap">
                    <span className="text-ink">{frame.phaseLabel}</span>
                    <span className="text-ink-subtle">280×210</span>
                  </div>
                  <div className="p-1">
                    <VectorPoseFrame poseKey={frame.svgComponentKey} />
                  </div>
                  <div className="px-2.5 py-2 border-t border-dashed border-line bg-surface text-xs text-ink-muted leading-snug mt-auto">
                    {frame.cueCaption}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 pt-2.5 border-t border-dashed border-line flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setActiveStepIdx((i) => (i - 1 + frames.length) % frames.length)}
              className="px-2.5 py-1 rounded-md border border-line-strong text-xs font-medium text-ink-muted hover:text-ink hover:border-ink cursor-pointer"
            >
              ← Prev
            </button>
            <div className="flex items-center gap-1.5">
              {frames.map((frame, i) => (
                <button
                  key={frame.id}
                  type="button"
                  aria-label={`Select step ${i + 1}: ${frame.phaseLabel}`}
                  onClick={() => setActiveStepIdx(i)}
                  className={`w-7 h-7 rounded-full border font-mono text-xs font-bold cursor-pointer transition ${
                    i === activeStepIdx
                      ? 'bg-ink text-ink-inverse border-ink'
                      : 'bg-surface text-ink border-line-strong hover:border-ink'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setActiveStepIdx((i) => (i + 1) % frames.length)}
              className="px-2.5 py-1 rounded-md border border-line-strong text-xs font-medium text-ink-muted hover:text-ink hover:border-ink cursor-pointer"
            >
              Next →
            </button>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[11px] text-ink-subtle">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-4 h-[3px] rounded bg-primary-mover" /> Active mover
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-4 h-[3px] rounded bg-arrow" /> Motion path
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-4 h-[3px] rounded bg-angle" /> Joint angle
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-4 border-t-2 border-dashed border-guide" /> Alignment line
            </span>
          </div>
        </>
      ) : (
        <>
          <div className="border border-line-strong rounded-md bg-surface overflow-hidden">
            {exercise.anatomyImage.status === 'pending' ? (
              <div className="drafting-grid aspect-[16/10] flex flex-col items-center justify-center p-6 text-center">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border border-amber-600 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-500/70 mb-3">
                  Plate Queued • Clean Vector Live
                </span>
                <p className="text-[15px] font-bold text-ink">
                  Detailed Anatomy Illustration Pending Quota Reset
                </p>
                <p className="text-xs text-ink-muted mt-1.5 max-w-md leading-relaxed">
                  Target plate for <strong>{exercise.name}</strong> ({exercise.anatomyImage.cameraAngle}) is queued for the next illustration pass. Zero broken image requests — switch to Clean Vector for full step-by-step form diagrams right now.
                </p>
                <p className="font-mono text-[10.5px] text-ink-subtle mt-2.5">
                  Slot: {exercise.anatomyImage.src}
                </p>
                <button
                  type="button"
                  onClick={() => onModeChange('vector')}
                  className="mt-4 px-3.5 py-1.5 rounded-md bg-ink text-ink-inverse text-xs font-semibold cursor-pointer hover:opacity-90"
                >
                  View Clean Vector Diagrams
                </button>
              </div>
            ) : !imgFailed ? (
              <div className="anatomy-plate-frame">
                <img
                  src={exercise.anatomyImage.src}
                  alt={exercise.anatomyImage.alt}
                  onError={() => setImgFailed(true)}
                  className="w-full h-auto block object-contain"
                />
              </div>
            ) : (
              <div className="aspect-[16/10] flex flex-col items-center justify-center p-6 text-center bg-surface-muted border-dashed">
                <p className="font-mono text-xs font-bold text-ink">Anatomy plate failed to load</p>
                <p className="text-xs text-ink-muted mt-1 max-w-sm">
                  Switch back to Clean Vector to view the step-by-step pose diagrams for {exercise.name}.
                </p>
                <button
                  type="button"
                  onClick={() => onModeChange('vector')}
                  className="mt-3 px-3 py-1.5 rounded-md bg-ink text-ink-inverse text-xs font-semibold cursor-pointer hover:opacity-90"
                >
                  Switch to Clean Vector
                </button>
              </div>
            )}
          </div>

          <div className="mt-2.5 px-3 py-2 bg-surface-muted border border-dashed border-line-strong rounded-md font-mono text-[11px] text-ink-muted flex flex-wrap justify-between gap-2">
            <span>{exercise.anatomyImage.cameraAngle}</span>
            <span>
              {exercise.anatomyImage.status === 'pending'
                ? 'Status: queued (no 404)'
                : 'Static plate • No baked-in labels'}
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[11px] text-ink-subtle">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-2.5 h-2.5 rounded-[2px] bg-primary-mover" /> Primary mover
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-2.5 h-2.5 rounded-[2px] bg-secondary-mover" /> Secondary mover
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-2.5 h-2.5 rounded-[2px] bg-stabilizer-mover" /> Stabilizer
            </span>
          </div>
        </>
      )}
    </section>
  );
}
