import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CategoryFilterBar } from '../components/exercise/CategoryFilterBar';
import { ExerciseCard } from '../components/exercise/ExerciseCard';
import {
  ALL_CATEGORY_OPTIONS,
  EQUIPMENT_OPTIONS,
  STANDARD_MUSCLES,
  getEquipmentLabel,
} from '../data/muscles';
import {
  EXERCISES,
  countExercisesForEquipment,
  getMuscleExerciseMatches,
} from '../data/exercises';
import { matchesCategory } from '../lib/muscleTree';
import type { Difficulty, Equipment, ExerciseCategory, MuscleId } from '../types/exercise';

const DIFFICULTY_OPTIONS = ['all', 'beginner', 'intermediate', 'advanced'] as const;

function formatListWithAmpersand(items: string[]): string {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} & ${items[items.length - 1]}`;
}

export function ExercisesDirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [muscleFilter, setMuscleFilter] = useState<'all' | MuscleId>('all');
  const resultsStatusRef = useRef<HTMLSpanElement>(null);
  const pendingStatusFocusRef = useRef(false);

  const rawCat = searchParams.get('cat');
  const categoryFilter: 'all' | ExerciseCategory = ALL_CATEGORY_OPTIONS.some((o) => o.id === rawCat)
    ? (rawCat as 'all' | ExerciseCategory)
    : 'all';

  const rawEq = searchParams.get('eq');
  const equipmentFilter: 'all' | Equipment = EQUIPMENT_OPTIONS.some((o) => o.id === rawEq)
    ? (rawEq as 'all' | Equipment)
    : 'all';

  const rawDiff = searchParams.get('diff');
  const difficultyFilter: 'all' | Difficulty = (DIFFICULTY_OPTIONS as readonly string[]).includes(
    rawDiff ?? '',
  )
    ? (rawDiff as 'all' | Difficulty)
    : 'all';

  const updateFilterParam = (key: 'cat' | 'eq' | 'diff', next: string) => {
    setSearchParams(
      (prev) => {
        const nextParams = new URLSearchParams(prev);
        if (next === 'all') {
          nextParams.delete(key);
        } else {
          nextParams.set(key, next);
        }
        return nextParams;
      },
      { replace: true },
    );
  };

  const setCategoryFilter = (next: 'all' | ExerciseCategory) => updateFilterParam('cat', next);
  const setEquipmentFilter = (next: 'all' | Equipment) => updateFilterParam('eq', next);
  const setDifficultyFilter = (next: 'all' | Difficulty) => updateFilterParam('diff', next);

  const { categoryCounts, equipmentCounts } = useMemo(() => {
    const nextCategoryCounts = new Map<'all' | ExerciseCategory, number>();
    const nextEquipmentCounts = new Map<'all' | Equipment, number>();

    if (muscleFilter !== 'all') {
      for (const opt of ALL_CATEGORY_OPTIONS) {
        nextCategoryCounts.set(
          opt.id,
          getMuscleExerciseMatches(muscleFilter, equipmentFilter, difficultyFilter, opt.id).primary
            .length,
        );
      }
      for (const opt of EQUIPMENT_OPTIONS) {
        nextEquipmentCounts.set(
          opt.id,
          getMuscleExerciseMatches(muscleFilter, opt.id, difficultyFilter, categoryFilter).primary
            .length,
        );
      }
      return {
        categoryCounts: nextCategoryCounts,
        equipmentCounts: nextEquipmentCounts,
      };
    }

    const difficultyFiltered =
      difficultyFilter === 'all'
        ? EXERCISES
        : EXERCISES.filter((ex) => ex.difficulty === difficultyFilter);

    for (const opt of ALL_CATEGORY_OPTIONS) {
      nextCategoryCounts.set(
        opt.id,
        difficultyFiltered.filter(
          (ex) =>
            matchesCategory(ex, opt.id) &&
            (equipmentFilter === 'all' || ex.equipment === equipmentFilter),
        ).length,
      );
    }
    for (const opt of EQUIPMENT_OPTIONS) {
      nextEquipmentCounts.set(
        opt.id,
        difficultyFiltered.filter(
          (ex) =>
            matchesCategory(ex, categoryFilter) &&
            (opt.id === 'all' || ex.equipment === opt.id),
        ).length,
      );
    }
    return {
      categoryCounts: nextCategoryCounts,
      equipmentCounts: nextEquipmentCounts,
    };
  }, [categoryFilter, muscleFilter, equipmentFilter, difficultyFilter]);

  const filtered = useMemo(() => {
    if (muscleFilter !== 'all') {
      return [
        ...getMuscleExerciseMatches(
          muscleFilter,
          equipmentFilter,
          difficultyFilter,
          categoryFilter,
        ).primary,
      ];
    }
    return EXERCISES.filter(
      (ex) =>
        matchesCategory(ex, categoryFilter) &&
        (equipmentFilter === 'all' || ex.equipment === equipmentFilter) &&
        (difficultyFilter === 'all' || ex.difficulty === difficultyFilter),
    );
  }, [categoryFilter, muscleFilter, equipmentFilter, difficultyFilter]);

  const hasFilters =
    categoryFilter !== 'all' ||
    muscleFilter !== 'all' ||
    equipmentFilter !== 'all' ||
    difficultyFilter !== 'all';

  const equipmentSummary = useMemo(() => {
    const activeParts: string[] = [];
    const zeroLabels: string[] = [];
    for (const opt of EQUIPMENT_OPTIONS) {
      if (opt.id === 'all') continue;
      const count = countExercisesForEquipment(opt.id);
      const label = getEquipmentLabel(opt.id);
      if (count > 0) {
        activeParts.push(`${label} (${count})`);
      } else {
        zeroLabels.push(label);
      }
    }
    const base = activeParts.join(' • ');
    if (zeroLabels.length === 0) return base;
    const queued = formatListWithAmpersand(zeroLabels);
    return base ? `${base} • ${queued} queued next` : `${queued} queued next`;
  }, []);

  useEffect(() => {
    if (pendingStatusFocusRef.current) {
      pendingStatusFocusRef.current = false;
      resultsStatusRef.current?.focus();
    }
  }, [categoryFilter, muscleFilter, equipmentFilter, difficultyFilter]);

  const clearAll = () => {
    pendingStatusFocusRef.current = true;
    setMuscleFilter('all');
    setSearchParams(
      (prev) => {
        const nextParams = new URLSearchParams(prev);
        nextParams.delete('cat');
        nextParams.delete('eq');
        nextParams.delete('diff');
        return nextParams;
      },
      { replace: true },
    );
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
          Browse every exercise across the full library by category, muscle group, equipment, or difficulty. All {EXERCISES.length} guides include Clean Vector pose diagrams, activation charts, tempo bars, and researched coaching cues.
        </p>
      </div>

      <div className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-3.5 sm:p-4 flex flex-col gap-2.5 mb-4">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-mono text-[11px] uppercase text-ink-subtle min-w-[80px]">Category</span>
          <CategoryFilterBar
            value={categoryFilter}
            onChange={setCategoryFilter}
            getCount={(c) => categoryCounts.get(c) ?? 0}
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Muscle filter">
          <span className="font-mono text-[11px] uppercase text-ink-subtle min-w-[80px]">Muscle</span>
          <button
            type="button"
            aria-pressed={muscleFilter === 'all'}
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
              aria-pressed={muscleFilter === m.id}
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

        <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Equipment filter">
          <span className="font-mono text-[11px] uppercase text-ink-subtle min-w-[80px]">Equipment</span>
          {EQUIPMENT_OPTIONS.map((opt) => {
            const count = equipmentCounts.get(opt.id) ?? 0;
            const active = equipmentFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setEquipmentFilter(opt.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer transition ${
                  active
                    ? 'bg-ink border-ink text-ink-inverse'
                    : count === 0
                      ? 'bg-surface border-dashed border-line-strong text-ink-muted hover:border-ink hover:text-ink'
                      : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
                }`}
              >
                {opt.label}
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? 'text-ink-inverse/80' : 'text-ink-muted'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Difficulty filter">
          <span className="font-mono text-[11px] uppercase text-ink-subtle min-w-[80px]">Difficulty</span>
          {DIFFICULTY_OPTIONS.map((diff) => (
            <button
              key={diff}
              type="button"
              aria-pressed={difficultyFilter === diff}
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
        <span
          ref={resultsStatusRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="focus:outline-none"
        >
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
          <h2 className="text-lg font-bold text-ink mb-1.5">
            0 guides yet for this filter combination — planned next
          </h2>
          <p className="text-sm text-ink-muted mb-4">
            Clear filters to browse all {EXERCISES.length} live guides.
          </p>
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
