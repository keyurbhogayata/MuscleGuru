import { useId, useMemo } from 'react';
import { getCategoryLabel, getEquipmentLabel, MUSCLE_MAP } from '../../data/muscles';
import { getMuscleExerciseMatches } from '../../data/exercises';
import { MAP_ZOOM_VIEWBOXES } from '../../data/body-map/shared';
import { STANDARD_BODY_MAP } from '../../data/body-map/standard';
import type {
  BodyMapLayerSpec,
  BodyMapRegionSpec,
  BodyView,
  Equipment,
  ExerciseCategory,
  MapZoomRegion,
  MuscleId,
  MuscleRole,
  SvgShapeSpec,
} from '../../types/exercise';

interface BodyMapSvgProps {
  view: BodyView;
  interactive?: boolean;
  className?: string;
  equipmentFilter?: 'all' | Equipment;
  categoryFilter?: 'all' | ExerciseCategory;
  hoveredMuscle?: MuscleId | null;
  roleMap?: Partial<Record<MuscleId, MuscleRole>>;
  layerSpec?: BodyMapLayerSpec;
  zoom?: MapZoomRegion;
  isTransitioning?: boolean;
  onHover?: (muscleId: MuscleId | null, clientX?: number, clientY?: number) => void;
  onSelect?: (muscleId: MuscleId) => void;
}

interface ShapeRenderProps {
  className?: string;
  fill?: string;
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
  pointerEvents?: 'none';
}

function renderSvgShape(shape: SvgShapeSpec, key: string, extraProps?: ShapeRenderProps) {
  switch (shape.kind) {
    case 'path':
      return (
        <path
          key={key}
          d={shape.d}
          className={extraProps?.className}
          fill={shape.fill ?? extraProps?.fill}
          stroke={shape.stroke ?? extraProps?.stroke}
          strokeOpacity={shape.strokeOpacity ?? extraProps?.strokeOpacity}
          strokeWidth={shape.strokeWidth ?? extraProps?.strokeWidth}
          pointerEvents={extraProps?.pointerEvents}
        />
      );
    case 'line':
      return (
        <line
          key={key}
          x1={shape.x1}
          y1={shape.y1}
          x2={shape.x2}
          y2={shape.y2}
          className={extraProps?.className}
          stroke={shape.stroke ?? extraProps?.stroke}
          strokeOpacity={shape.strokeOpacity ?? extraProps?.strokeOpacity}
          strokeWidth={shape.strokeWidth ?? extraProps?.strokeWidth}
          pointerEvents={extraProps?.pointerEvents}
        />
      );
    case 'ellipse':
      return <ellipse key={key} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} {...extraProps} />;
    case 'rect':
      return <rect key={key} x={shape.x} y={shape.y} width={shape.width} height={shape.height} rx={shape.rx} {...extraProps} />;
    default: {
      const _exhaustive: never = shape;
      return _exhaustive;
    }
  }
}

function formatRegionStatus(
  primaryCount: number,
  secondaryCount: number,
  equipmentFilter: 'all' | Equipment,
  categoryFilter: 'all' | ExerciseCategory,
): string {
  const filterWords: string[] = [];
  if (categoryFilter !== 'all') {
    filterWords.push(getCategoryLabel(categoryFilter).toLowerCase());
  }
  if (equipmentFilter !== 'all') {
    filterWords.push(getEquipmentLabel(equipmentFilter).toLowerCase());
  }
  if (filterWords.length === 0) {
    if (primaryCount > 0) return `${primaryCount} guide${primaryCount === 1 ? '' : 's'}`;
    if (secondaryCount > 0) return `${secondaryCount} secondary/stabilizer match${secondaryCount === 1 ? '' : 'es'}`;
    return '0 guides yet — planned next';
  }
  const prefix = `${filterWords.join(' ')} `;
  if (primaryCount > 0) return `${primaryCount} ${prefix}guide${primaryCount === 1 ? '' : 's'}`;
  if (secondaryCount > 0) {
    return `0 primary, ${secondaryCount} secondary/stabilizer ${prefix}match${secondaryCount === 1 ? '' : 'es'}`;
  }
  return `0 ${prefix}guides`;
}

export function BodyMapSvg({
  view,
  interactive = false,
  className = 'body-map-svg-main',
  equipmentFilter = 'all',
  categoryFilter = 'all',
  hoveredMuscle = null,
  roleMap,
  layerSpec = STANDARD_BODY_MAP,
  zoom = 'full',
  isTransitioning = false,
  onHover,
  onSelect,
}: BodyMapSvgProps) {
  const viewSpec = layerSpec.views[view];
  const activeViewBox = zoom === 'full' ? layerSpec.viewBox : MAP_ZOOM_VIEWBOXES[zoom];
  const svgClassName = `${className}${isTransitioning ? ' is-transitioning' : ''}${zoom !== 'full' ? ` is-zoomed zoom-${zoom}` : ''}`;
  const hasRoleMap = Boolean(roleMap);
  const hatchPatternId = `hatch-secondary-${useId().replace(/:/g, '')}`;

  const matchCountsByMuscle = useMemo(() => {
    const map = new Map<MuscleId, { primaryCount: number; secondaryCount: number }>();
    if (hasRoleMap) return map;
    for (const region of viewSpec.regions) {
      if (map.has(region.muscleId)) continue;
      const matches = getMuscleExerciseMatches(region.muscleId, equipmentFilter, 'all', categoryFilter);
      map.set(region.muscleId, {
        primaryCount: matches.primary.length,
        secondaryCount: matches.secondary.length,
      });
    }
    return map;
  }, [viewSpec, equipmentFilter, categoryFilter, hasRoleMap]);

  const getRegionProps = (region: BodyMapRegionSpec) => {
    const { muscleId, regionId } = region;
    if (roleMap) {
      const role = roleMap[muscleId];
      return {
        'data-region': regionId,
        className: `mini-region${role ? ` role-${role}` : ''}`,
      };
    }

    const { primaryCount, secondaryCount } = matchCountsByMuscle.get(muscleId) ?? {
      primaryCount: 0,
      secondaryCount: 0,
    };
    const hasActiveFilter = equipmentFilter !== 'all' || categoryFilter !== 'all';
    const isDimmed = hasActiveFilter && primaryCount === 0;
    const isSecondaryOnly = !hasActiveFilter && primaryCount === 0 && secondaryCount > 0;
    const isEmptyLayer = !hasActiveFilter && primaryCount === 0 && secondaryCount === 0;
    const isHovered = hoveredMuscle === muscleId;
    const regionClass = `muscle-region${isDimmed ? ' is-dimmed' : ''}${isSecondaryOnly ? ' is-secondary-only' : ''}${isEmptyLayer ? ' is-empty-layer' : ''}${isHovered ? ' is-hovered' : ''}`;

    if (!interactive) {
      return {
        'data-region': regionId,
        className: regionClass,
      };
    }

    const muscle = MUSCLE_MAP[muscleId];
    const statusLabel = formatRegionStatus(primaryCount, secondaryCount, equipmentFilter, categoryFilter);
    return {
      className: regionClass,
      'data-region': regionId,
      'data-muscle': muscleId,
      tabIndex: 0,
      role: 'button' as const,
      'aria-label': `${muscle.name} (${statusLabel})`,
      onMouseEnter: (e: React.MouseEvent<SVGGElement>) => onHover?.(muscleId, e.clientX, e.clientY),
      onMouseMove: (e: React.MouseEvent<SVGGElement>) => onHover?.(muscleId, e.clientX, e.clientY),
      onMouseLeave: () => onHover?.(null),
      onFocus: () => onHover?.(muscleId),
      onBlur: () => onHover?.(null),
      onClick: () => onSelect?.(muscleId),
      onKeyDown: (e: React.KeyboardEvent<SVGGElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect?.(muscleId);
        }
      },
    };
  };

  return (
    <svg
      className={svgClassName}
      style={!roleMap ? ({ '--hatch-secondary': `url(#${hatchPatternId})` } as React.CSSProperties) : undefined}
      viewBox={activeViewBox}
      role={interactive && !roleMap ? 'group' : 'img'}
      aria-label={viewSpec.ariaLabel}
    >
      {!roleMap && (
        <defs>
          <pattern id={hatchPatternId} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="var(--map-hatch-bg)" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="var(--map-hatch-stripe)" strokeOpacity="0.45" strokeWidth="1.6" />
          </pattern>
        </defs>
      )}
      {viewSpec.silhouette.map((item, idx) =>
        renderSvgShape(item.shape, `sil-${idx}`, { className: item.className }),
      )}

      {viewSpec.regions.map((region) => (
        <g key={region.regionId} {...getRegionProps(region)}>
          {region.shapes.map((shape, idx) =>
            renderSvgShape(shape, `${region.regionId}-shape-${idx}`),
          )}
          {region.detailLines?.map((line, idx) =>
            renderSvgShape(line, `${region.regionId}-detail-${idx}`, {
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 1,
              pointerEvents: 'none',
            }),
          )}
        </g>
      ))}
    </svg>
  );
}
