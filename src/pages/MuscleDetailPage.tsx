import { useEffect, useMemo, useRef } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BodyMapSvg } from '../components/body-map/BodyMapSvg';
import { CategoryFilterBar } from '../components/exercise/CategoryFilterBar';
import { ExerciseCard } from '../components/exercise/ExerciseCard';
import { ALL_CATEGORY_OPTIONS, EQUIPMENT_OPTIONS, MUSCLES, MUSCLE_MAP } from '../data/muscles';
import { EXERCISES, getMuscleExerciseMatches } from '../data/exercises';
import { getAncestors, muscleAppearsOnLayer, resolveRoleMapForLayer } from '../lib/muscleTree';
import { useBodyMapLayer } from '../hooks/useMapLayer';
import type {
  Difficulty,
  Equipment,
  ExerciseCategory,
  MuscleId,
  MuscleMapLayer,
  MuscleRole,
} from '../types/exercise';

const DIFFICULTY_OPTIONS = ['all', 'beginner', 'intermediate', 'advanced'] as const;

function buildQueryString({
  cat,
  eq,
  layer,
}: {
  cat: 'all' | ExerciseCategory;
  eq: 'all' | Equipment;
  layer: 'intermediate' | 'detailed' | null;
}): string {
  const params = new URLSearchParams();
  if (cat !== 'all') params.set('cat', cat);
  if (eq !== 'all') params.set('eq', eq);
  if (layer) params.set('layer', layer);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function MuscleDetailPage() {
  const { muscleId } = useParams<{ muscleId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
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

  useEffect(() => {
    if (pendingStatusFocusRef.current) {
      pendingStatusFocusRef.current = false;
      resultsStatusRef.current?.focus();
    }
  }, [categoryFilter, equipmentFilter, difficultyFilter]);

  const clearFilters = () => {
    pendingStatusFocusRef.current = true;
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

  const hasFilters =
    categoryFilter !== 'all' || equipmentFilter !== 'all' || difficultyFilter !== 'all';

  const rawLayerParam = searchParams.get('layer');
  const layerParam: 'intermediate' | 'detailed' | null =
    rawLayerParam === 'intermediate' || rawLayerParam === 'detailed' ? rawLayerParam : null;
  const sharedQuery = buildQueryString({
    cat: categoryFilter,
    eq: equipmentFilter,
    layer: layerParam,
  });
  const mapHref = `/${sharedQuery}`;

  const muscle = muscleId ? MUSCLE_MAP[muscleId as MuscleId] : undefined;
  const miniLayer: MuscleMapLayer = muscle
    ? muscleAppearsOnLayer(muscle, 'standard')
      ? 'standard'
      : muscleAppearsOnLayer(muscle, 'intermediate')
        ? 'intermediate'
        : 'detailed'
    : 'standard';
  const { spec: miniLayerSpec, isLoading: miniLoading } = useBodyMapLayer(miniLayer);

  const miniRoleMap = useMemo(
    () =>
      muscle
        ? (resolveRoleMapForLayer(
            [{ muscleId: muscle.id, role: 'primary' }],
            miniLayerSpec.layer,
            MUSCLES,
          ) as Partial<Record<MuscleId, MuscleRole>>)
        : {},
    [muscle, miniLayerSpec.layer],
  );

  const allMatches = useMemo(
    () => (muscle ? getMuscleExerciseMatches(muscle.id) : null),
    [muscle],
  );

  const matches = useMemo(
    () =>
      muscle
        ? getMuscleExerciseMatches(muscle.id, equipmentFilter, difficultyFilter, categoryFilter)
        : null,
    [muscle, categoryFilter, equipmentFilter, difficultyFilter],
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<'all' | ExerciseCategory, number>();
    if (!muscle) return counts;
    for (const opt of ALL_CATEGORY_OPTIONS) {
      counts.set(
        opt.id,
        getMuscleExerciseMatches(muscle.id, equipmentFilter, difficultyFilter, opt.id).primary
          .length,
      );
    }
    return counts;
  }, [muscle, equipmentFilter, difficultyFilter]);

  const equipmentCounts = useMemo(() => {
    const counts = new Map<'all' | Equipment, number>();
    if (!muscle) return counts;
    for (const opt of EQUIPMENT_OPTIONS) {
      counts.set(
        opt.id,
        getMuscleExerciseMatches(muscle.id, opt.id, difficultyFilter, categoryFilter).primary
          .length,
      );
    }
    return counts;
  }, [muscle, categoryFilter, difficultyFilter]);

  if (!muscle || !allMatches || !matches) {
    return (
      <div className="max-w-[1160px] mx-auto px-4 py-12 text-center">
        <div className="bg-surface border-[1.5px] border-dashed border-line-strong rounded-[10px] p-9">
          <h1 className="text-xl font-bold mb-2">Muscle group not found</h1>
          <p className="text-sm text-ink-muted mb-4">
            Head back to the muscle map to pick a muscle group.
          </p>
          <Link to={mapHref} className="inline-block px-4 py-2 rounded-md bg-ink text-ink-inverse text-sm font-semibold hover:opacity-90">
            ← Back to Muscle Map
          </Link>
        </div>
      </div>
    );
  }

  const ancestors = getAncestors(muscle.id, MUSCLES).reverse();
  const childMuscles = MUSCLES.filter((m) => m.parentMuscleId === muscle.id);

  return (
    <div className="max-w-[1160px] mx-auto px-3 sm:px-5 pt-5 pb-14">
      <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle mb-3.5 flex-wrap">
        <Link to={mapHref} className="hover:text-ink hover:underline">
          ← Muscle Map
        </Link>
        {ancestors.map((anc) => (
          <span key={anc.id} className="inline-flex items-center gap-2">
            <span>/</span>
            <Link to={`/muscles/${anc.id}${sharedQuery}`} className="hover:text-ink hover:underline">
              {anc.name}
            </Link>
          </span>
        ))}
        <span>/</span>
        <strong className="text-ink">{muscle.name}</strong>
      </div>

      <div className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 mb-4">
        <div className="min-w-[96px] h-[108px] border border-dashed border-line-strong rounded-md bg-surface-muted flex items-center justify-center gap-1 p-1 shrink-0">
          {muscle.views.map((view) => (
            <BodyMapSvg
              key={view}
              view={view}
              layerSpec={miniLayerSpec}
              isTransitioning={miniLoading}
              roleMap={miniRoleMap}
              className="h-full w-auto"
            />
          ))}
        </div>
        <div className="min-w-0">
          <h1 className="text-[26px] sm:text-[28px] font-bold tracking-tight leading-tight text-ink">
            {muscle.name}
          </h1>
          <div className="font-mono text-xs text-ink-subtle mt-0.5">{muscle.latinName}</div>
          <p className="text-sm text-ink-muted mt-1.5 max-w-[66ch]">{muscle.description}</p>
          {muscle.plannedSubMuscles.length > 0 && (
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
          )}
          {childMuscles.length > 0 && (
            <div className="mt-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle mb-1.5">
                Sub-regions &amp; related areas
              </div>
              <div className="flex flex-wrap gap-1.5">
                {childMuscles.map((child) => (
                  <Link
                    key={child.id}
                    to={`/muscles/${child.id}${sharedQuery}`}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-line-strong bg-surface text-ink hover:border-ink hover:bg-surface-muted transition"
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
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
              className={`px-2.5 py-1 rounded-full border text-xs font-medium capitalize cursor-pointer transition ${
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

      <div className="flex items-center justify-between font-mono text-xs text-ink-muted mb-3 flex-wrap gap-2">
        <span
          ref={resultsStatusRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="focus:outline-none"
        >
          Primary: {matches.primary.length} of {allMatches.primary.length}
          {matches.secondary.length > 0 ? ` • Also trains: ${matches.secondary.length}` : ''}
        </span>
        {muscle.plannedV1Count > 0 && <span>v1 target: {muscle.plannedV1Count} staples</span>}
      </div>

      {matches.primary.length > 0 ? (
        <section>
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-2.5">
            Primary Exercises
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.primary.map((ex) => (
              <ExerciseCard key={ex.slug} exercise={ex} />
            ))}
          </div>
        </section>
      ) : (
        <div className="bg-surface/85 border-[1.5px] border-dashed border-line-strong rounded-[10px] p-8 text-center">
          <h2 className="text-lg font-bold text-ink mb-1.5">
            {allMatches.primary.length === 0
              ? `0 primary exercises for ${muscle.name} yet`
              : '0 guides yet for this filter — planned next'}
          </h2>
          <p className="text-sm text-ink-muted max-w-lg mx-auto mb-4">
            {allMatches.primary.length === 0
              ? allMatches.secondary.length > 0
                ? matches.secondary.length > 0
                  ? `Check Also Trains below for ${matches.secondary.length} exercise${matches.secondary.length === 1 ? '' : 's'} that work ${muscle.name} as a secondary mover or stabilizer.`
                  : `Try clearing filters to see ${allMatches.secondary.length} Also Trains match${allMatches.secondary.length === 1 ? '' : 'es'} for ${muscle.name}.`
                : `No exercises in the ${EXERCISES.length}-guide library target ${muscle.name} yet.`
              : matches.secondary.length > 0
                ? `Try clearing filters to view the live primary exercise guides for ${muscle.name}, or check Also Trains below (${matches.secondary.length} match${matches.secondary.length === 1 ? '' : 'es'}).`
                : `Try clearing filters to view the live primary exercise guides for ${muscle.name}.`}
          </p>
          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2 rounded-md bg-ink text-ink-inverse text-xs font-semibold cursor-pointer hover:opacity-90"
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

      {matches.secondary.length > 0 && (
        <section className="mt-7">
          <div className="mb-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Also Trains (Secondary / Stabilizer)
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              These exercises work {muscle.name} as a secondary mover or stabilizer.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.secondary.map((ex) => (
              <ExerciseCard key={ex.slug} exercise={ex} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
