import { MUSCLE_MAP } from '../../data/muscles';
import { countExercisesForMuscle } from '../../data/exercises';
import type { BodyView, Equipment, MuscleId, MuscleRole } from '../../types/exercise';

interface BodyMapSvgProps {
  view: BodyView;
  interactive?: boolean;
  className?: string;
  equipmentFilter?: 'all' | Equipment;
  hoveredMuscle?: MuscleId | null;
  roleMap?: Partial<Record<MuscleId, MuscleRole>>;
  onHover?: (muscleId: MuscleId | null, clientX?: number, clientY?: number) => void;
  onSelect?: (muscleId: MuscleId) => void;
}

export function BodyMapSvg({
  view,
  interactive = false,
  className = 'body-map-svg-main',
  equipmentFilter = 'all',
  hoveredMuscle = null,
  roleMap,
  onHover,
  onSelect,
}: BodyMapSvgProps) {
  const getRegionProps = (muscleId: MuscleId) => {
    const muscle = MUSCLE_MAP[muscleId];
    if (roleMap) {
      const role = roleMap[muscleId];
      return {
        className: `mini-region${role ? ` role-${role}` : ''}`,
      };
    }

    const count = countExercisesForMuscle(muscleId, equipmentFilter);
    const dimmed = equipmentFilter !== 'all' && count === 0;
    const isHovered = hoveredMuscle === muscleId;
    const regionClass = `muscle-region${dimmed ? ' is-dimmed' : ''}${isHovered ? ' is-hovered' : ''}`;

    if (!interactive) {
      return { className: regionClass };
    }

    const statusLabel = count > 0 ? `${count} live POC guide${count === 1 ? '' : 's'}` : 'Planned in v1 batch';
    return {
      className: regionClass,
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

  const sharedBase = (
    <>
      <ellipse className="body-silhouette" cx="170" cy="48" rx="22" ry="27" />
      <rect className="body-silhouette" x="157" y="72" width="26" height="22" rx="6" />
      <path className="body-silhouette" d="M62 292 L50 326 Q48 334 55 335 L64 334 Q70 332 72 323 L78 296 Z" />
      <path className="body-silhouette" d="M278 292 L290 326 Q292 334 285 335 L276 334 Q270 332 268 323 L262 296 Z" />
      <path className="body-silhouette" d="M132 544 L126 574 Q124 584 139 585 L154 585 Q160 584 157 572 L152 544 Z" />
      <path className="body-silhouette" d="M208 544 L214 574 Q216 584 201 585 L186 585 Q180 584 183 572 L188 544 Z" />
      <line className="body-detail-line" x1="170" y1="88" x2="170" y2="544" />
      <ellipse className="body-silhouette" cx="143" cy="422" rx="14" ry="13" />
      <ellipse className="body-silhouette" cx="197" cy="422" rx="14" ry="13" />
    </>
  );

  if (view === 'front') {
    return (
      <svg
        className={className}
        viewBox="0 0 340 600"
        role="img"
        aria-label="Interactive front human muscle diagram"
      >
        <path
          className="body-silhouette"
          d="M120 96 L157 88 L183 88 L220 96 L236 146 L216 250 L224 298 L170 318 L116 298 L124 250 L104 146 Z"
        />
        {sharedBase}
        <path className="body-silhouette" d="M126 270 L214 270 L216 298 L170 322 L124 298 Z" />

        <g {...getRegionProps('shoulders')}>
          <path d="M120 96 Q98 100 92 128 Q90 144 102 152 L119 148 Q121 124 126 105 Z" />
          <path d="M220 96 Q242 100 248 128 Q250 144 238 152 L221 148 Q219 124 214 105 Z" />
        </g>

        <g {...getRegionProps('chest')}>
          <path d="M126 105 L168 112 L168 164 Q146 170 120 157 Q118 130 126 105 Z" />
          <path d="M214 105 L172 112 L172 164 Q194 170 220 157 Q222 130 214 105 Z" />
        </g>

        <g {...getRegionProps('core')}>
          <path d="M125 166 Q148 175 170 171 Q192 175 215 166 L211 258 L170 278 L129 258 Z" />
          <line x1="149" y1="173" x2="149" y2="262" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <line x1="191" y1="173" x2="191" y2="262" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <line x1="133" y1="200" x2="207" y2="200" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <line x1="134" y1="229" x2="206" y2="229" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
        </g>

        <g {...getRegionProps('biceps')}>
          <path d="M100 154 L88 152 Q76 184 74 222 L95 224 Q106 196 109 162 Z" />
          <path d="M240 154 L252 152 Q264 184 266 222 L245 224 Q234 196 231 162 Z" />
        </g>

        <g {...getRegionProps('forearms')}>
          <path d="M74 228 L94 230 L80 295 L61 290 Z" />
          <path d="M266 228 L246 230 L260 295 L279 290 Z" />
        </g>

        <g {...getRegionProps('quads')}>
          <path d="M122 292 L166 320 L158 412 L127 412 Q112 356 122 292 Z" />
          <path d="M218 292 L174 320 L182 412 L213 412 Q228 356 218 292 Z" />
          <line x1="143" y1="322" x2="142" y2="405" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
          <line x1="197" y1="322" x2="198" y2="405" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
        </g>

        <g {...getRegionProps('calves')}>
          <path d="M127 434 L158 434 Q162 478 153 542 L131 542 Q121 486 127 434 Z" />
          <path d="M213 434 L182 434 Q178 478 187 542 L209 542 Q219 486 213 434 Z" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 340 600"
      role="img"
      aria-label="Interactive back human muscle diagram"
    >
      <path
        className="body-silhouette"
        d="M120 96 L157 88 L183 88 L220 96 L236 146 L216 250 L224 298 L170 318 L116 298 L124 250 L104 146 Z"
      />
      {sharedBase}

      <g {...getRegionProps('shoulders')}>
        <path d="M120 96 Q98 100 92 128 Q90 144 102 152 L119 148 Q121 124 126 105 Z" />
        <path d="M220 96 Q242 100 248 128 Q250 144 238 152 L221 148 Q219 124 214 105 Z" />
      </g>

      <g {...getRegionProps('upper-back-lats')}>
        <path d="M156 88 L184 88 L216 104 L217 152 L198 206 L170 212 L142 206 L123 152 L124 104 Z" />
        <line x1="170" y1="92" x2="170" y2="210" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
        <path d="M135 128 L166 148 M205 128 L174 148" fill="none" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1" />
      </g>

      <g {...getRegionProps('lower-back')}>
        <path d="M142 212 L198 212 L208 262 L170 266 L132 262 Z" />
        <line x1="170" y1="214" x2="170" y2="264" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
      </g>

      <g {...getRegionProps('triceps')}>
        <path d="M100 154 L88 152 Q76 184 74 222 L95 224 Q106 196 109 162 Z" />
        <path d="M240 154 L252 152 Q264 184 266 222 L245 224 Q234 196 231 162 Z" />
        <line x1="90" y1="168" x2="86" y2="214" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="250" y1="168" x2="254" y2="214" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
      </g>

      <g {...getRegionProps('forearms')}>
        <path d="M74 228 L94 230 L80 295 L61 290 Z" />
        <path d="M266 228 L246 230 L260 295 L279 290 Z" />
      </g>

      <g {...getRegionProps('glutes')}>
        <path d="M128 266 L169 270 L169 326 Q142 332 120 314 Q118 286 128 266 Z" />
        <path d="M212 266 L171 270 L171 326 Q198 332 220 314 Q222 286 212 266 Z" />
      </g>

      <g {...getRegionProps('hamstrings')}>
        <path d="M121 322 Q146 336 167 330 L158 412 L127 412 Q114 366 121 322 Z" />
        <path d="M219 322 Q194 336 173 330 L182 412 L213 412 Q226 366 219 322 Z" />
      </g>

      <g {...getRegionProps('calves')}>
        <path d="M128 434 L158 434 Q167 472 152 542 L132 542 Q118 478 128 434 Z" />
        <path d="M212 434 L182 434 Q173 472 188 542 L208 542 Q222 478 212 434 Z" />
        <path d="M143 438 L143 488 M197 438 L197 488" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
      </g>
    </svg>
  );
}
