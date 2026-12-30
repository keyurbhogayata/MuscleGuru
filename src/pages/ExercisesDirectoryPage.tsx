import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExerciseCard } from '../components/exercise/ExerciseCard';
import { EQUIPMENT_OPTIONS, STANDARD_MUSCLES } from '../data/muscles';
import { EXERCISES, getMuscleExerciseMatches } from '../data/exercises';
import type { Difficulty, Equipment, MuscleId } from '../types/exercise';

export function ExercisesDirectoryPage() {
  const [muscleFilter, setMuscleFilter] = useState<'all' | MuscleId>('all');
  const [equipmentFilter, setEquipmentFilter] = useState<'all' | Equipment>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');

  const filtered = useMemo(() => {
    if (muscleFilter !== 'all') {
      return [...getMuscleExerciseMatches(muscleFilter, equipmentFilter, difficultyFilter).primary];
    }
    return EXERCISES.filter(
      (ex) =>
        (equipmentFilter === 'all' || ex.equipment === equipmentFilter) &&
        (difficultyFilter === 'all' || ex.difficulty === difficultyFilter),
    );
  }, [muscleFilter, equipmentFilter, difficultyFilter]);

  const hasFilters = muscleFilter !== 'all' || equipmentFilter !== 'all' || difficultyFilter !== 'all';
  const equipmentSummary = useMemo(
    () =>
      EQUIPMENT_OPTIONS.filter((opt) => opt.id !== 'all')
        .map((opt) => `${opt.label} (${EXERCISES.filter((ex) => ex.equipment === opt.id).length})`)
        .join(' • '),
    [],
  );
  const clearAll = () => {
    setMuscleFilter('all');
    setEquipmentFilter('all');
    setDifficultyFilter('all');
  };

  return (
    <div className="max-w-[1160px] mx-auto px-3 sm:px-5 pt-5 pb-14">
      <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle mb-3.5">
        <Link to="/" className="hover:text-ink hover:underline">
          ← Muscle Map
        </Link>
        <span>/</span>
        <strong className="text-ink">Exercise Library</strong>
      </div>

      <div className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-5 mb-4">
        <h1 className="text-[26px] sm:text-[28px] font-bold tracking-tight leading-tight text-ink">
          All {EXERCISES.length} Exercises
        </h1>
        <p className="font-mono text-xs text-ink-subtle mt-1">
          {equipmentSummary}
        </p>
        <p className="text-sm text-ink-muted mt-2 max-w-[70ch]">
          Browse every exercise across the full library by muscle group, equipment, or difficulty. All {EXERCISES.length} guides include Clean Vector pose diagrams, activation charts, tempo bars, and researched coaching cues.
        </p>
      </div>

      <div className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-3.5 sm:p-4 flex flex-col gap-2.5 mb-4">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[11px] uppercase text-ink-subtle min-w-[80px]">Muscle</span>
          <button
            type="button"
            onClick={() => setMuscleFilter('all')}
            className={`px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer ${
              muscleFilter === 'all'
                ? 'bg-ink border-ink text-ink-inverse'
                : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            All
          </button>
          {STANDARD_MUSCLES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMuscleFilter(m.id)}
              className={`px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer ${
                muscleFilter === m.id
                  ? 'bg-ink border-ink text-ink-inverse'
                  : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[11px] uppercase text-ink-subtle min-w-[80px]">Equipment</span>
          {EQUIPMENT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setEquipmentFilter(opt.id)}
              className={`px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer ${
                equipmentFilter === opt.id
                  ? 'bg-ink border-ink text-ink-inverse'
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
              className={`px-2.5 py-1 rounded-full border text-xs font-medium capitalize cursor-pointer ${
                difficultyFilter === diff
                  ? 'bg-ink border-ink text-ink-inverse'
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
          Showing {filtered.length} of {EXERCISES.length} live guides
        </span>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="px-2.5 py-1 rounded border border-line-strong text-ink hover:border-ink cursor-pointer"
          >
            Clear All Filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((ex) => (
            <ExerciseCard key={ex.slug} exercise={ex} />
          ))}
        </div>
      ) : (
        <div className="bg-surface/85 border-[1.5px] border-dashed border-line-strong rounded-[10px] p-8 text-center">
          <h2 className="text-lg font-bold text-ink mb-1.5">No exercises match that combination</h2>
          <p className="text-sm text-ink-muted mb-4">Clear filters to browse all {EXERCISES.length} live guides.</p>
          <button
            type="button"
            onClick={clearAll}
            className="px-4 py-2 rounded-md bg-ink text-ink-inverse text-xs font-semibold cursor-pointer hover:opacity-90"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
