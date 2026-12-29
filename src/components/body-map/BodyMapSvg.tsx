import { MUSCLE_MAP } from '../../data/muscles';
import { getMuscleExerciseMatches } from '../../data/exercises';
import { STANDARD_BODY_MAP } from '../../data/body-map/standard';
import type {
  BodyMapLayerSpec,
  BodyMapRegionSpec,
  BodyView,
  Equipment,
  MuscleId,
  MuscleRole,
  SvgShapeSpec,
} from '../../types/exercise';

interface BodyMapSvgProps {
  view: BodyView;
  interactive?: boolean;
  className?: string;
  equipmentFilter?: 'all' | Equipment;
  hoveredMuscle?: MuscleId | null;
  roleMap?: Partial<Record<MuscleId, MuscleRole>>;
  layerSpec?: BodyMapLayerSpec;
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
      return <path key={key} d={shape.d} {...extraProps} />;
    case 'line':
      return <line key={key} x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} {...extraProps} />;
    case 'ellipse':
      return <ellipse key={key} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} {...extraProps} />;
    case 'rect':
      return <rect key={key} x={shape.x} y={shape.y} width={shape.width} height={shape.height} rx={shape.rx} {...extraProps} />;
  }
}

function formatRegionStatus(primaryCount: number, secondaryCount: number, equipmentFilter: 'all' | Equipment): string {
  if (equipmentFilter === 'all') {
    if (primaryCount > 0) return `${primaryCount} guide${primaryCount === 1 ? '' : 's'}`;
    if (secondaryCount > 0) return `${secondaryCount} secondary/stabilizer match${secondaryCount === 1 ? '' : 'es'}`;
    return '0 guides yet';
  }
  if (primaryCount > 0) return `${primaryCount} ${equipmentFilter} guide${primaryCount === 1 ? '' : 's'}`;
  if (secondaryCount > 0) {
    return `0 primary, ${secondaryCount} secondary/stabilizer ${equipmentFilter} match${secondaryCount === 1 ? '' : 'es'}`;
  }
  return `0 ${equipmentFilter} guides`;
}

export function BodyMapSvg({
  view,
  interactive = false,
  className = 'body-map-svg-main',
  equipmentFilter = 'all',
  hoveredMuscle = null,
  roleMap,
  layerSpec = STANDARD_BODY_MAP,
  onHover,
  onSelect,
}: BodyMapSvgProps) {
  const viewSpec = layerSpec.views[view];

  const getRegionProps = (region: BodyMapRegionSpec) => {
    const { muscleId, regionId } = region;
    const muscle = MUSCLE_MAP[muscleId];
    if (roleMap) {
      const role = roleMap[muscleId];
      return {
        'data-region': regionId,
        className: `mini-region${role ? ` role-${role}` : ''}`,
      };
    }

    const matches = getMuscleExerciseMatches(muscleId, equipmentFilter);
    const primaryCount = matches.primary.length;
    const secondaryCount = matches.secondary.length;
    const dimmed = equipmentFilter !== 'all' && primaryCount === 0;
    const isHovered = hoveredMuscle === muscleId;
    const regionClass = `muscle-region${dimmed ? ' is-dimmed' : ''}${isHovered ? ' is-hovered' : ''}`;

    if (!interactive) {
      return {
        'data-region': regionId,
        className: regionClass,
      };
    }

    const statusLabel = formatRegionStatus(primaryCount, secondaryCount, equipmentFilter);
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
      className={className}
      viewBox={layerSpec.viewBox}
      role="img"
      aria-label={viewSpec.ariaLabel}
    >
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
              stroke: line.kind === 'path' || line.kind === 'line' ? (line.stroke ?? 'currentColor') : 'currentColor',
              strokeOpacity: line.kind === 'path' || line.kind === 'line' ? line.strokeOpacity : undefined,
              strokeWidth: line.kind === 'path' || line.kind === 'line' ? (line.strokeWidth ?? 1) : 1,
              pointerEvents: 'none',
            }),
          )}
        </g>
      ))}
    </svg>
  );
}
