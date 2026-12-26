import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BodyMapSvg } from '../components/body-map/BodyMapSvg';
import { ExerciseCard } from '../components/exercise/ExerciseCard';
import { EQUIPMENT_OPTIONS, MUSCLE_MAP, PLANNED_BATCH_EXERCISES } from '../data/muscles';
import { EXERCISES } from '../data/exercises';
import type { Difficulty, Equipment, MuscleId } from '../types/exercise';

export function MuscleDetailPage() {
  const { muscleId } = useParams<{ muscleId: string }>();
  const [searchParams] = useSearchParams();
  const initialEq = (searchParams.get('eq') as Equipment | null) ?? 'all';
  const [equipmentFilter, setEquipmentFilter] = useState<'all' | Equipment>(
    EQUIPMENT_OPTIONS.some((o) => o.id === initialEq) ? initialEq : 'all',
  );
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');

  const muscle = muscleId ? MUSCLE_MAP[muscleId as MuscleId] : undefined;

  const allForMuscle = useMemo(
    () => (muscle ? EXERCISES.filter((ex) => ex.primaryMuscle === muscle.id) : []),
    [muscle],
  );

  const filtered = useMemo(
    () =>
      allForMuscle.filter(
        (ex) =>
          (equipmentFilter === 'all' || ex.equipment === equipmentFilter) &&
          (difficultyFilter === 'all' || ex.difficulty === difficultyFilter),
      ),
    [allForMuscle, equipmentFilter, difficultyFilter],
  );

  if (!muscle) {
    return (
      <div className="max-w-[1160px] mx-auto px-4 py-12 text-center">
        <div className="bg-surface border-[1.5px] border-dashed border-line-strong rounded-[10px] p-9">
          <h1 className="text-xl font-bold mb-2">Muscle group not found</h1>
          <p className="text-sm text-ink-muted mb-4">Head back to the body map to pick one of the 12 groups.</p>
          <Link to="/" className="inline-block px-4 py-2 rounded-md bg-ink text-white text-sm font-semibold">
            ← Back to Muscle Map
          </Link>
        </div>
      </div>
    );
  }

  const plannedNext = PLANNED_BATCH_EXERCISES[muscle.id] ?? [];

  return (
    <div className="max-w-[1160px] mx-auto px-3 sm:px-5 pt-5 pb-14">
      <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle mb-3.5 flex-wrap">
        <Link to="/" className="hover:text-ink hover:underline">
          ← Muscle Map
        </Link>
        <span>/</span>
        <span>Muscles</span>
        <span>/</span>
        <strong className="text-ink">{muscle.name}</strong>
      </div>

      <div className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 mb-4">
        <div className="w-[96px] h-[108px] border border-dashed border-line-strong rounded-md bg-surface-muted flex items-center justify-center p-1 shrink-0">
          {muscle.views.map((view) => (
            <BodyMapSvg
              key={view}
              view={view}
              roleMap={{ [muscle.id]: 'primary' }}
              className="h-full w-auto"
            />
          ))}
        </div>
        <div>
          <h1 className="text-[26px] sm:text-[28px] font-bold tracking-tight leading-tight text-ink">
            {muscle.name}
          </h1>
          <div className="font-mono text-xs text-ink-subtle mt-0.5">{muscle.latinName}</div>
          <p className="text-sm text-ink-muted mt-1.5 max-w-[66ch]">{muscle.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {muscle.plannedSubMuscles.map((sub) => (
              <span
                key={sub}
                className="font-mono text-[10px] px-2 py-0.5 rounded border border-dashed border-line-strong bg-surface-muted text-ink-subtle"
              >
                {sub}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-3.5 sm:p-4 flex flex-col gap-2.5 mb-4">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[11px] uppercase text-ink-subtle min-w-[80px]">Equipment</span>
          {EQUIPMENT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setEquipmentFilter(opt.id)}
              className={`px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer transition ${
                equipmentFilter === opt.id
                  ? 'bg-ink border-ink text-white'
                  : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[11px] uppercase text-ink-subtle min-w-[80px]">Difficulty</span>
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => setDifficultyFilter(diff)}
              className={`px-2.5 py-1 rounded-full border text-xs font-medium capitalize cursor-pointer transition ${
                difficultyFilter === diff
                  ? 'bg-ink border-ink text-white'
                  : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-xs text-ink-muted mb-3">
        <span>
          Showing {filtered.length} of {allForMuscle.length} live exercise{allForMuscle.length === 1 ? '' : 's'}
        </span>
        <span>v1 target: {muscle.plannedV1Count} staples</span>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((ex) => (
            <ExerciseCard key={ex.slug} exercise={ex} />
          ))}
        </div>
      ) : (
        <div className="bg-white/85 border-[1.5px] border-dashed border-line-strong rounded-[10px] p-8 text-center">
          <h2 className="text-lg font-bold text-ink mb-1.5">
            {allForMuscle.length === 0
              ? `${muscle.name} guides are queued for v1 batches`
              : `No ${muscle.name} exercises match those filters`}
          </h2>
          <p className="text-sm text-ink-muted max-w-lg mx-auto mb-4">
            {allForMuscle.length === 0
              ? `${muscle.name} guides are queued for the next batch of the 24-exercise v1 library (${EXERCISES.length} live so far).`
              : 'Try clearing filters to view the live exercise guides for this muscle group.'}
          </p>
          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            {(equipmentFilter !== 'all' || difficultyFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setEquipmentFilter('all');
                  setDifficultyFilter('all');
                }}
                className="px-4 py-2 rounded-md bg-ink text-white text-xs font-semibold cursor-pointer"
              >
                Clear Filters
              </button>
            )}
            <Link
              to="/exercises"
              className="px-4 py-2 rounded-md border border-line-strong bg-surface text-ink text-xs font-semibold hover:border-ink"
            >
              View {EXERCISES.length} Live Guides →
            </Link>
          </div>
        </div>
      )}

      {plannedNext.length > 0 && (
        <div className="mt-6 p-4 border border-dashed border-line-strong rounded-[10px] bg-white/70">
          <div className="font-mono text-[11px] font-bold uppercase text-ink-subtle mb-2">
            Queued next in the 24-exercise v1 plan
          </div>
          <div className="flex flex-wrap gap-2">
            {plannedNext.map((label) => (
              <span
                key={label}
                className="font-mono text-xs px-2.5 py-1 rounded border border-line-strong bg-surface text-ink-muted"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
