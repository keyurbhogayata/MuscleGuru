import { Link } from 'react-router-dom';
import { getCategoryLabel, getEquipmentLabel, MUSCLE_MAP } from '../../data/muscles';
import type { Exercise } from '../../types/exercise';
import { VectorPoseFrame } from './VectorPoseFrame';

interface ExerciseCardProps {
  exercise: Exercise;
}

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  const primary = MUSCLE_MAP[exercise.primaryMuscle];
  const allSecondary = exercise.activations
    .filter((a) => a.role !== 'primary')
    .map((a) => a.label.replace(/\s*\([^)]*\)/g, '').trim());
  const extraCount = Math.max(0, allSecondary.length - 3);
  const secondary =
    allSecondary.slice(0, 3).join(', ') + (extraCount > 0 ? ` (+${extraCount} more)` : '');

  const thumbFrame = exercise.vectorFrames[1] ?? exercise.vectorFrames[0];

  return (
    <Link
      to={`/exercises/${exercise.slug}`}
      className="group flex flex-col bg-surface border border-line-strong rounded-[10px] overflow-hidden shadow-xs hover:-translate-y-0.5 hover:border-ink hover:shadow-md transition"
    >
      <div className="drafting-grid relative h-[156px] border-b border-line flex items-center justify-center p-2">
        <span
          className="absolute top-2 left-2 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-700 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-500/70 uppercase"
          title={
            exercise.secondaryCategories?.length
              ? `Also: ${exercise.secondaryCategories.map(getCategoryLabel).join(', ')}`
              : undefined
          }
        >
          {getCategoryLabel(exercise.category)}
          {exercise.secondaryCategories?.length
            ? ` +${exercise.secondaryCategories.length}`
            : ''}
        </span>
        <span className="absolute top-2 right-2 font-mono text-[10px] px-1.5 py-0.5 rounded border border-line-strong bg-surface/95 text-ink-subtle">
          {exercise.vectorFrames.length} frames
        </span>
        <div className="w-full max-w-[230px]">
          <VectorPoseFrame poseKey={thumbFrame.svgComponentKey} />
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-[17px] font-bold leading-tight text-ink group-hover:underline">
          {exercise.name}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded border ${
              exercise.difficulty === 'beginner'
                ? 'border-teal-600 text-teal-700 bg-teal-50 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-500/70'
                : 'border-violet-600 text-violet-700 bg-violet-50 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-500/70'
            }`}
          >
            {exercise.difficulty}
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded border border-line-strong bg-surface-muted text-ink">
            {getEquipmentLabel(exercise.equipment)}
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded border border-line-strong bg-surface-muted text-ink">
            {exercise.force}
          </span>
        </div>
        <p className="text-xs text-ink-muted leading-snug">
          <strong className="text-ink">Primary:</strong> {primary.name}
          <br />
          <strong className="text-ink">Also:</strong> {secondary}
        </p>
        <div className="mt-auto pt-2 border-t border-dashed border-line flex items-center justify-between font-mono text-xs font-bold text-ink">
          <span className="tabular-nums">{exercise.starterPrescription}</span>
          <span>Open Guide →</span>
        </div>
      </div>
    </Link>
  );
}
