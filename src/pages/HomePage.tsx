import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BodyMapSvg, formatMuscleStatus } from '../components/body-map/BodyMapSvg';
import { CategoryFilterBar } from '../components/exercise/CategoryFilterBar';
import { MAP_ZOOM_OPTIONS } from '../data/body-map/shared';
import {
  ALL_CATEGORY_OPTIONS,
  EQUIPMENT_OPTIONS,
  MAP_LAYER_OPTIONS,
  MUSCLE_MAP,
  MUSCLES,
  getCategoryLabel,
  getEquipmentLabel,
} from '../data/muscles';
import {
  EXERCISES,
  V1_TARGET_EXERCISE_COUNT,
  countExercisesForCategory,
  countExercisesForEquipment,
  countExercisesForMuscle,
  getMuscleExerciseMatches,
} from '../data/exercises';
import { muscleAppearsOnLayer } from '../lib/muscleTree';
import { useBodyMapLayer, useMapLayer, useMapZoom } from '../hooks/useMapLayer';
import type { BodyView, Equipment, ExerciseCategory, MuscleId } from '../types/exercise';

interface HomePageProps {
  onOpenWelcome: () => void;
}

const EQUIPMENT_POPOVER_WIDTH = 364;
const VIEWPORT_PADDING = 12;

export function HomePage({ onOpenWelcome }: HomePageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mapView, setMapView] = useState<BodyView>('front');
  const [mapLayer, setMapLayer] = useMapLayer();
  const [mapZoom, setMapZoom] = useMapZoom(mapLayer);
  const { spec: layerSpec, isLoading, error: layerError } = useBodyMapLayer(mapLayer);

  const rawCat = searchParams.get('cat');
  const category: 'all' | ExerciseCategory = ALL_CATEGORY_OPTIONS.some((o) => o.id === rawCat)
    ? (rawCat as 'all' | ExerciseCategory)
    : 'all';

  const rawEq = searchParams.get('eq');
  const equipment: 'all' | Equipment = EQUIPMENT_OPTIONS.some((o) => o.id === rawEq)
    ? (rawEq as 'all' | Equipment)
    : 'all';

  const updateFilterParam = (key: 'cat' | 'eq', next: string) => {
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

  const setCategory = (next: 'all' | ExerciseCategory) => updateFilterParam('cat', next);
  const setEquipment = (next: 'all' | Equipment) => updateFilterParam('eq', next);

  const resetFilters = () => {
    setSearchParams(
      (prev) => {
        const nextParams = new URLSearchParams(prev);
        nextParams.delete('cat');
        nextParams.delete('eq');
        return nextParams;
      },
      { replace: true },
    );
  };
  const [equipmentOpen, setEquipmentOpen] = useState(false);
  const [equipmentPopoverLeft, setEquipmentPopoverLeft] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleId | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);
  const equipmentPopoverRef = useRef<HTMLDivElement>(null);
  const equipmentButtonRef = useRef<HTMLButtonElement>(null);
  const equipmentOptionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileFiltersButtonRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  const activeFilterCount = (category !== 'all' ? 1 : 0) + (equipment !== 'all' ? 1 : 0);
  const hasActiveFilter = activeFilterCount > 0;
  const activeFilterParts: string[] = [];
  if (category !== 'all') activeFilterParts.push(getCategoryLabel(category));
  if (equipment !== 'all') activeFilterParts.push(getEquipmentLabel(equipment));
  const activeFilterSummary = activeFilterParts.length > 0 ? activeFilterParts.join(' • ') : 'All';

  const { totalShown, categoryCounts, equipmentCounts } = useMemo(() => {
    const nextCategoryCounts = new Map<'all' | ExerciseCategory, number>();
    for (const opt of ALL_CATEGORY_OPTIONS) {
      nextCategoryCounts.set(opt.id, countExercisesForCategory(opt.id, equipment));
    }
    const nextEquipmentCounts = new Map<'all' | Equipment, number>();
    for (const opt of EQUIPMENT_OPTIONS) {
      nextEquipmentCounts.set(opt.id, countExercisesForEquipment(opt.id, category));
    }
    return {
      totalShown: countExercisesForMuscle('all', equipment, category),
      categoryCounts: nextCategoryCounts,
      equipmentCounts: nextEquipmentCounts,
    };
  }, [category, equipment]);
  const getCategoryCount = (c: 'all' | ExerciseCategory) => categoryCounts.get(c) ?? 0;

  const visibleMuscles = useMemo(
    () => MUSCLES.filter((m) => muscleAppearsOnLayer(m, mapLayer)),
    [mapLayer],
  );
  const previewMuscle = hoveredMuscle ? MUSCLE_MAP[hoveredMuscle] : null;
  const previewMatches = previewMuscle
    ? getMuscleExerciseMatches(previewMuscle.id, equipment, 'all', category)
    : null;
  const previewPrimary = previewMatches?.primary.length ?? 0;
  const previewSecondary = previewMatches?.secondary.length ?? 0;
  const previewIsSecondaryOnly =
    !hasActiveFilter && previewPrimary === 0 && previewSecondary > 0;
  const previewStatusLabel = previewMuscle
    ? formatMuscleStatus(previewPrimary, previewSecondary, equipment, category)
    : '';

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 640px)');
    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setFiltersOpen(false);
      } else {
        setEquipmentOpen(false);
      }
    }
    mediaQuery.addEventListener('change', handleBreakpointChange);
    return () => {
      mediaQuery.removeEventListener('change', handleBreakpointChange);
    };
  }, []);

  useLayoutEffect(() => {
    if (!equipmentOpen) return;

    function updatePosition() {
      const container = equipmentPopoverRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      if (rect.width === 0) {
        setEquipmentOpen(false);
        return;
      }
      const popoverWidth = Math.min(EQUIPMENT_POPOVER_WIDTH, viewportWidth - VIEWPORT_PADDING * 2);
      const preferredLeft = rect.right - popoverWidth;
      const maxLeft = Math.max(VIEWPORT_PADDING, viewportWidth - VIEWPORT_PADDING - popoverWidth);
      const clampedLeft = Math.max(VIEWPORT_PADDING, Math.min(preferredLeft, maxLeft));
      setEquipmentPopoverLeft(clampedLeft - rect.left);
    }

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('resize', updatePosition);
    };
  }, [equipmentOpen]);

  useEffect(() => {
    if (!equipmentOpen) return;

    const activeIdx = EQUIPMENT_OPTIONS.findIndex((opt) => opt.id === equipment);
    const targetIdx = activeIdx >= 0 ? activeIdx : 0;
    const rafId = requestAnimationFrame(() => {
      equipmentOptionRefs.current[targetIdx]?.focus();
    });

    function handlePointerDown(event: PointerEvent) {
      if (equipmentPopoverRef.current && !equipmentPopoverRef.current.contains(event.target as Node)) {
        setEquipmentOpen(false);
      }
    }

    function handleFocusIn(event: FocusEvent) {
      if (equipmentPopoverRef.current && !equipmentPopoverRef.current.contains(event.target as Node)) {
        setEquipmentOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setEquipmentOpen(false);
        equipmentButtonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [equipmentOpen, equipment]);

  const handleHover = (muscleId: MuscleId | null, clientX?: number, clientY?: number) => {
    setHoveredMuscle(muscleId);
    if (muscleId && typeof clientX === 'number' && typeof clientY === 'number') {
      setTooltipPos({ x: clientX, y: clientY });
    } else {
      setTooltipPos(null);
    }
  };

  const openMuscle = (muscleId: MuscleId) => {
    setTooltipPos(null);
    const params = new URLSearchParams();
    if (category !== 'all') params.set('cat', category);
    if (equipment !== 'all') params.set('eq', equipment);
    if (mapLayer !== 'standard') params.set('layer', mapLayer);
    const qs = params.toString();
    navigate(`/muscles/${muscleId}${qs ? `?${qs}` : ''}`);
  };

  return (
    <section
      aria-label="Interactive Muscle Map"
      className="min-h-[calc(100vh-58px)] flex flex-col items-center px-2.5 sm:px-4 pt-2 sm:pt-2.5 pb-3.5 max-w-[1360px] mx-auto"
    >
      {/* Compact single-row controls right above the max-screen diagram */}
      <div className="w-full flex items-center justify-center gap-1.5 sm:gap-2.5 flex-wrap pb-1.5">
        <div
          className="inline-flex p-[3px] bg-surface-muted border border-line-strong rounded-full gap-0.5 shrink-0"
          role="tablist"
          aria-label="Body map orientation"
        >
          {(['front', 'back'] as const).map((side) => (
            <button
              key={side}
              type="button"
              role="tab"
              aria-selected={mapView === side}
              onClick={() => {
                setMapView(side);
                setHoveredMuscle(null);
                setTooltipPos(null);
              }}
              className={`px-2.5 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold capitalize cursor-pointer transition ${
                mapView === side ? 'bg-ink text-ink-inverse shadow-xs' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {side}
            </button>
          ))}
        </div>

        <div
          className="inline-flex p-[3px] bg-surface-muted border border-line-strong rounded-full gap-0.5 shrink-0"
          role="tablist"
          aria-label="Map detail level"
        >
          {MAP_LAYER_OPTIONS.map((opt) => {
            const active = mapLayer === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                disabled={!opt.available}
                aria-disabled={!opt.available}
                title={opt.hint}
                onClick={() => {
                  if (!opt.available) return;
                  setMapLayer(opt.id);
                  setHoveredMuscle(null);
                  setTooltipPos(null);
                }}
                className={`px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap transition ${
                  !opt.available
                    ? 'border border-dashed border-line-strong text-ink-subtle opacity-55 cursor-not-allowed'
                    : active
                      ? 'bg-ink text-ink-inverse shadow-xs cursor-pointer'
                      : 'text-ink-muted hover:text-ink cursor-pointer'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <button
          ref={mobileFiltersButtonRef}
          type="button"
          aria-expanded={filtersOpen}
          aria-controls={filtersOpen ? 'home-mobile-filters' : undefined}
          onClick={() => setFiltersOpen((v) => !v)}
          className={`sm:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold whitespace-nowrap cursor-pointer shrink-0 transition ${
            filtersOpen || activeFilterCount > 0
              ? 'bg-ink border-ink text-ink-inverse shadow-xs'
              : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
          }`}
        >
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <>
              <span
                aria-hidden="true"
                className="inline-grid place-items-center min-w-[16px] h-[16px] px-1 rounded-full bg-ink-inverse text-ink font-mono text-[10px] leading-none"
              >
                {activeFilterCount}
              </span>
              <span className="sr-only">, {activeFilterCount} active</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenWelcome}
          title="How MuscleGuru works (Welcome guide)"
          aria-label="Open welcome guide"
          className="w-[30px] h-[30px] rounded-full border border-line-strong bg-surface text-ink font-mono font-bold text-[13px] grid place-items-center shrink-0 cursor-pointer hover:bg-ink hover:text-ink-inverse hover:border-ink transition"
        >
          ?
        </button>
      </div>

      {/* Row 2 (desktop): compact centered Category + Gear popover bar */}
      <div className="hidden sm:flex items-center justify-center flex-wrap gap-2 px-2.5 py-1 mb-1.5 bg-surface/75 border border-line-strong rounded-2xl shadow-xs max-w-full">
        <CategoryFilterBar
          compact
          value={category}
          onChange={setCategory}
          getCount={getCategoryCount}
        />

        <span className="h-5 w-px bg-line-strong shrink-0" aria-hidden="true" />

        <div ref={equipmentPopoverRef} className="relative shrink-0">
          <button
            ref={equipmentButtonRef}
            type="button"
            aria-expanded={equipmentOpen}
            aria-haspopup="dialog"
            aria-controls={equipmentOpen ? 'home-equipment-popover' : undefined}
            onClick={() => setEquipmentOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] sm:text-xs font-medium whitespace-nowrap cursor-pointer transition ${
              equipment !== 'all'
                ? 'bg-ink border-ink text-ink-inverse'
                : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            <span>Gear: {equipment === 'all' ? 'All' : getEquipmentLabel(equipment)}</span>
            <span aria-hidden="true" className="text-[10px]">
              {equipmentOpen ? '▴' : '▾'}
            </span>
          </button>

          {equipmentOpen && (
            <div
              id="home-equipment-popover"
              role="dialog"
              aria-label="Equipment filter"
              style={{ left: equipmentPopoverLeft }}
              className="absolute top-full mt-1.5 z-30 w-[364px] max-w-[calc(100vw-1.5rem)] rounded-[10px] border border-line-strong bg-surface p-2.5 shadow-md"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  Equipment
                </span>
                {equipment !== 'all' && (
                  <button
                    type="button"
                    onClick={() => {
                      setEquipment('all');
                      setEquipmentOpen(false);
                      equipmentButtonRef.current?.focus();
                    }}
                    className="font-mono text-[11px] text-ink-muted hover:text-ink underline underline-offset-2 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                {EQUIPMENT_OPTIONS.map((opt, idx) => {
                  const count = equipmentCounts.get(opt.id) ?? 0;
                  const active = equipment === opt.id;
                  return (
                    <button
                      key={opt.id}
                      ref={(el) => {
                        equipmentOptionRefs.current[idx] = el;
                      }}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setEquipment(opt.id);
                        setEquipmentOpen(false);
                        equipmentButtonRef.current?.focus();
                      }}
                      className={`min-w-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap cursor-pointer transition ${
                        opt.id === 'all' ? 'col-span-2 justify-center' : 'justify-between'
                      } ${
                        active
                          ? 'bg-ink border-ink text-ink-inverse'
                          : count === 0
                            ? 'bg-surface border-dashed border-line-strong text-ink-muted hover:border-ink hover:text-ink'
                            : 'bg-surface border-line-strong text-ink hover:border-ink hover:bg-surface-muted'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      <span
                        className={`shrink-0 font-mono text-[10px] tabular-nums ${
                          active ? 'text-ink-inverse/80' : 'text-ink-muted'
                        }`}
                      >
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={() => {
              resetFilters();
              setEquipmentOpen(false);
              equipmentButtonRef.current?.focus();
            }}
            className="px-2 py-0.5 rounded-full font-mono text-[11px] text-ink-muted hover:text-ink hover:bg-ink/5 whitespace-nowrap cursor-pointer transition"
          >
            Reset
          </button>
        )}
      </div>

      {/* Mobile inline Filters panel */}
      {filtersOpen && (
        <div
          id="home-mobile-filters"
          role="region"
          aria-label="Category and equipment filters"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && !event.currentTarget.querySelector('[role="menu"]')) {
              setFiltersOpen(false);
              mobileFiltersButtonRef.current?.focus();
            }
          }}
          className="sm:hidden w-full mb-1.5 bg-surface border border-line-strong rounded-[10px] p-2.5 shadow-xs flex flex-col gap-2.5"
        >
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                Category
              </span>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    resetFilters();
                    mobileFiltersButtonRef.current?.focus();
                  }}
                  className="font-mono text-[11px] text-ink-muted hover:text-ink underline underline-offset-2 cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
            <CategoryFilterBar
              compact
              value={category}
              onChange={setCategory}
              getCount={getCategoryCount}
            />
          </div>

          <div className="flex flex-col gap-1.5 pt-2 border-t border-line-strong/60">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
              Equipment
            </span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Equipment filter">
              {EQUIPMENT_OPTIONS.map((opt) => {
                const count = equipmentCounts.get(opt.id) ?? 0;
                const active = equipment === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setEquipment(opt.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium whitespace-nowrap cursor-pointer transition ${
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
          </div>
        </div>
      )}

      {mapLayer !== 'standard' && (
        <div
          className="inline-flex items-center p-[3px] bg-surface-muted border border-line-strong rounded-full gap-0.5 mb-1 max-w-full overflow-x-auto"
          role="group"
          aria-label="Map region zoom"
        >
          {MAP_ZOOM_OPTIONS.map((opt) => {
            const active = mapZoom === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setMapZoom(opt.id);
                  setHoveredMuscle(null);
                  setTooltipPos(null);
                }}
                className={`px-2.5 sm:px-3 py-0.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition ${
                  active ? 'bg-ink text-ink-inverse shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      {/* MAX-SCREEN CENTERPIECE: ONLY THE INTERACTIVE MUSCLE DIAGRAM */}
      <div className="relative flex-1 w-full flex flex-col items-center justify-center min-h-[380px] py-1">
        <div className="hidden lg:flex flex-col gap-1.5 absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-wider text-ink-subtle pointer-events-none">
          <span className="px-2 py-1 border border-dashed border-line-strong rounded bg-surface/70">
            {totalShown} / {EXERCISES.length} live
          </span>
          <span className="px-2 py-1 border border-dashed border-line-strong rounded bg-surface/70">
            Filter: {activeFilterSummary}
          </span>
        </div>

        <div className="hidden lg:flex flex-col gap-1.5 absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-wider text-ink-subtle pointer-events-none text-right">
          <span className="px-2 py-1 border border-dashed border-line-strong rounded bg-surface/70">
            Hover: preview
          </span>
          <span className="px-2 py-1 border border-dashed border-line-strong rounded bg-surface/70">
            Click: open muscle
          </span>
          <span className="px-2 py-1 border border-dashed border-line-strong rounded bg-surface/70">
            Tab + Enter
          </span>
        </div>

        <div className="flex flex-col items-center justify-center gap-1 w-full">
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-subtle bg-paper/90 px-2.5 py-0.5 rounded-full border border-dashed border-line-strong">
            {mapView === 'front' ? 'Anterior / Front' : 'Posterior / Back'}
          </span>
          <BodyMapSvg
            view={mapView}
            interactive
            equipmentFilter={equipment}
            categoryFilter={category}
            hoveredMuscle={hoveredMuscle}
            layerSpec={layerSpec}
            zoom={mapZoom}
            isTransitioning={isLoading}
            onHover={handleHover}
            onSelect={openMuscle}
          />
        </div>
      </div>

      {/* Quiet, compact bottom dock */}
      <div className="w-full max-w-[780px] flex flex-col gap-2 mt-0.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-3.5 py-2.5 bg-surface border border-line-strong rounded-[10px] shadow-xs min-h-[52px]">
          <div className="min-w-0">
            {previewMuscle ? (
              <>
                <div className="flex items-center gap-2 flex-wrap text-sm font-bold text-ink">
                  <span>{previewMuscle.name}</span>
                  <span
                    className={`font-mono text-[10px] uppercase font-semibold px-2 py-0.5 rounded border ${
                      previewIsSecondaryOnly
                        ? 'border-amber-500/70 bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-500/70'
                        : previewPrimary === 0
                          ? 'border-dashed border-line-strong bg-surface-muted text-ink-muted'
                          : 'border-line-strong bg-surface-muted text-ink'
                    }`}
                  >
                    {previewStatusLabel}
                  </span>
                </div>
                <p className="text-xs text-ink-subtle sm:truncate">
                  {previewMuscle.latinName} — {previewMuscle.description}
                </p>
              </>
            ) : (
              <>
                <div className="text-sm font-bold text-ink">Hover or tap any muscle region</div>
                <p className="text-xs text-ink-subtle">
                  {EXERCISES.length >= V1_TARGET_EXERCISE_COUNT
                    ? `${EXERCISES.length} guides live`
                    : `${EXERCISES.length} of ${V1_TARGET_EXERCISE_COUNT} staple guides live`}
                  {hasActiveFilter ? ` — ${totalShown} matching ${activeFilterSummary}` : ''}. Dimmed regions have 0 matches for the active filter.
                </p>
              </>
            )}
          </div>

          {previewMuscle ? (
            <button
              type="button"
              onClick={() => openMuscle(previewMuscle.id)}
              className="px-3.5 py-2 rounded-md border-[1.5px] border-ink bg-ink text-ink-inverse text-[13px] font-semibold whitespace-nowrap cursor-pointer hover:opacity-90 shrink-0"
            >
              Open {previewMuscle.name} →
            </button>
          ) : (
            <Link
              to="/exercises"
              className="px-3.5 py-2 rounded-md border border-line-strong bg-surface text-ink-muted text-[13px] font-medium whitespace-nowrap hover:border-ink hover:text-ink text-center shrink-0"
            >
              Browse All ({EXERCISES.length}) →
            </Link>
          )}
        </div>

        {layerError && (
          <p
            role="status"
            className="self-center font-mono text-[10px] text-amber-800 bg-amber-50/80 border border-dashed border-amber-400/70 dark:text-amber-300 dark:bg-amber-950/60 dark:border-amber-500/70 rounded px-2.5 py-0.5"
          >
            Could not load requested map layer — showing{' '}
            {MAP_LAYER_OPTIONS.find((o) => o.id === layerSpec.layer)?.label ?? 'Basic'} map.
          </p>
        )}

        <button
          type="button"
          aria-expanded={quickJumpOpen}
          onClick={() => setQuickJumpOpen((v) => !v)}
          className="self-center px-2.5 py-1 rounded text-[11px] font-mono text-ink-muted hover:text-ink hover:bg-ink/5 cursor-pointer"
        >
          {quickJumpOpen ? 'Hide' : 'Quick jump:'} {visibleMuscles.length} muscle list{' '}
          {quickJumpOpen ? '▴' : '▾'}
        </button>

        {quickJumpOpen && (
          <div className="flex flex-wrap justify-center gap-1.5 px-3 py-2.5 bg-surface border border-dashed border-line-strong rounded-[10px]">
            {visibleMuscles.map((m) => {
              const matches = getMuscleExerciseMatches(m.id, equipment, 'all', category);
              const p = matches.primary.length;
              const s = matches.secondary.length;
              const isSecondaryOnly = !hasActiveFilter && p === 0 && s > 0;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => openMuscle(m.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer transition ${
                    p > 0
                      ? 'bg-surface border-line-strong text-ink hover:border-ink'
                      : isSecondaryOnly
                        ? 'bg-amber-50/60 border-amber-500/60 text-amber-900 hover:border-amber-600 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-500/70 dark:hover:border-amber-400'
                        : 'bg-surface border-dashed border-line-strong text-ink-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  {m.name}{' '}
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isSecondaryOnly ? '' : 'text-ink-muted'
                    }`}
                  >
                    {p > 0 ? `(${p})` : isSecondaryOnly ? `(${s} sec)` : '(0)'}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Subtle floating cursor tooltip on desktop */}
      {previewMuscle && tooltipPos && (
        <div
          role="tooltip"
          className="hidden md:block fixed z-50 pointer-events-none px-2.5 py-1.5 rounded-md bg-ink text-ink-inverse shadow-lg max-w-[min(320px,calc(100vw-2rem))] leading-snug"
          style={{
            left: Math.max(16, Math.min(document.documentElement.clientWidth - 336, tooltipPos.x + 14)),
            top: tooltipPos.y,
            transform: 'translateY(-50%)',
          }}
        >
          <div className="text-[13px] font-bold leading-snug">{previewMuscle.name}</div>
          <div className="font-mono text-[10px] leading-snug text-ink-inverse/80">
            {previewMuscle.latinName} • {previewStatusLabel}
          </div>
        </div>
      )}
    </section>
  );
}
