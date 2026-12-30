import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BodyMapSvg } from '../components/body-map/BodyMapSvg';
import { MAP_ZOOM_OPTIONS } from '../data/body-map/shared';
import { EQUIPMENT_OPTIONS, MAP_LAYER_OPTIONS, MUSCLE_MAP, MUSCLES } from '../data/muscles';
import {
  EXERCISES,
  V1_TARGET_EXERCISE_COUNT,
  countExercisesForMuscle,
  getMuscleExerciseMatches,
} from '../data/exercises';
import { muscleAppearsOnLayer } from '../lib/muscleTree';
import { useBodyMapLayer, useMapLayer, useMapZoom } from '../hooks/useMapLayer';
import type { BodyView, Equipment, MuscleId } from '../types/exercise';

interface HomePageProps {
  onOpenWelcome: () => void;
}

export function HomePage({ onOpenWelcome }: HomePageProps) {
  const [mapView, setMapView] = useState<BodyView>('front');
  const [mapLayer, setMapLayer] = useMapLayer();
  const [mapZoom, setMapZoom] = useMapZoom(mapLayer);
  const { spec: layerSpec, isLoading, error: layerError } = useBodyMapLayer(mapLayer);
  const [equipment, setEquipment] = useState<'all' | Equipment>('all');
  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleId | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);
  const navigate = useNavigate();

  const totalShown = countExercisesForMuscle('all', equipment);
  const visibleMuscles = useMemo(
    () => MUSCLES.filter((m) => muscleAppearsOnLayer(m, mapLayer)),
    [mapLayer],
  );
  const previewMuscle = hoveredMuscle ? MUSCLE_MAP[hoveredMuscle] : null;
  const previewMatches = previewMuscle
    ? getMuscleExerciseMatches(previewMuscle.id, equipment)
    : null;
  const previewPrimary = previewMatches?.primary.length ?? 0;
  const previewSecondary = previewMatches?.secondary.length ?? 0;
  const previewIsSecondaryOnly =
    equipment === 'all' && previewPrimary === 0 && previewSecondary > 0;
  const previewIsEmptyAll =
    equipment === 'all' && previewPrimary === 0 && previewSecondary === 0;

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

        <div
          className="order-3 sm:order-none w-full sm:w-auto flex items-center justify-start sm:justify-center gap-1.5 flex-nowrap sm:flex-wrap overflow-x-auto pb-1 sm:pb-0"
          aria-label="Quick equipment filter"
        >
          {EQUIPMENT_OPTIONS.map((opt) => {
            const count = countExercisesForMuscle('all', opt.id);
            const active = equipment === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setEquipment(opt.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium whitespace-nowrap cursor-pointer transition ${
                  active
                    ? 'bg-ink border-ink text-ink-inverse'
                    : count === 0
                      ? 'bg-surface border-dashed border-line-strong text-ink-muted opacity-55 hover:opacity-90'
                      : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
                }`}
              >
                {opt.label}
                <span className="font-mono text-[10px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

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
          <span className="px-2 py-1 border border-dashed border-line-strong rounded bg-surface/70 capitalize">
            Filter: {equipment === 'all' ? 'All gear' : equipment}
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
                        : previewIsEmptyAll
                          ? 'border-dashed border-line-strong bg-surface-muted text-ink-subtle'
                          : 'border-line-strong bg-surface-muted text-ink'
                    }`}
                  >
                    {previewPrimary > 0
                      ? `${previewPrimary} live guide${previewPrimary === 1 ? '' : 's'}`
                      : equipment === 'all' && previewSecondary > 0
                        ? `${previewSecondary} secondary/stabilizer match${previewSecondary === 1 ? '' : 'es'}`
                        : equipment === 'all'
                          ? '0 guides yet — planned next'
                          : `0 ${equipment === 'dumbbells' ? 'dumbbell' : equipment} guides`}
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
                  {equipment !== 'all' ? ` for ${equipment}` : ''}. Dimmed regions have 0 matches for the active filter.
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
              const matches = getMuscleExerciseMatches(m.id, equipment);
              const p = matches.primary.length;
              const s = matches.secondary.length;
              const isSecondaryOnly = equipment === 'all' && p === 0 && s > 0;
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
                        : 'bg-surface border-dashed border-line-strong text-ink-muted opacity-55 hover:opacity-90'
                  }`}
                >
                  {m.name}{' '}
                  <span className="font-mono text-[10px] opacity-75">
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
          className="hidden md:block fixed z-50 pointer-events-none px-2.5 py-1.5 rounded-md bg-ink text-ink-inverse shadow-lg whitespace-nowrap"
          style={{
            left: Math.min(window.innerWidth - 230, tooltipPos.x + 14),
            top: tooltipPos.y,
            transform: 'translateY(-50%)',
          }}
        >
          <div className="text-[13px] font-bold leading-tight">{previewMuscle.name}</div>
          <div className="font-mono text-[10px] text-ink-inverse/75">
            {previewMuscle.latinName} •{' '}
            {previewPrimary > 0
              ? `${previewPrimary} guide${previewPrimary === 1 ? '' : 's'}`
              : equipment === 'all' && previewSecondary > 0
                ? `${previewSecondary} secondary`
                : equipment === 'all'
                  ? '0 guides yet'
                  : `0 ${equipment}`}
          </div>
        </div>
      )}
    </section>
  );
}
