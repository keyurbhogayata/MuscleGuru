import type { BodyMapLayerSpec, SilhouetteShapeSpec } from '../../types/exercise';

export const BODY_MAP_VIEWBOX = '0 0 340 600';

// Shared neutral anatomy base reused across front/back views and future map layers
// (head, neck, hands, feet, dashed midline, and knee ovals).
const TORSO_SILHOUETTE: SilhouetteShapeSpec = {
  className: 'body-silhouette',
  shape: {
    kind: 'path',
    d: 'M120 96 L157 88 L183 88 L220 96 L236 146 L216 250 L224 298 L170 318 L116 298 L124 250 L104 146 Z',
  },
};

const SHARED_BASE_SILHOUETTE: SilhouetteShapeSpec[] = [
  { className: 'body-silhouette', shape: { kind: 'ellipse', cx: 170, cy: 48, rx: 22, ry: 27 } },
  { className: 'body-silhouette', shape: { kind: 'rect', x: 157, y: 72, width: 26, height: 22, rx: 6 } },
  {
    className: 'body-silhouette',
    shape: { kind: 'path', d: 'M62 292 L50 326 Q48 334 55 335 L64 334 Q70 332 72 323 L78 296 Z' },
  },
  {
    className: 'body-silhouette',
    shape: { kind: 'path', d: 'M278 292 L290 326 Q292 334 285 335 L276 334 Q270 332 268 323 L262 296 Z' },
  },
  {
    className: 'body-silhouette',
    shape: { kind: 'path', d: 'M132 544 L126 574 Q124 584 139 585 L154 585 Q160 584 157 572 L152 544 Z' },
  },
  {
    className: 'body-silhouette',
    shape: { kind: 'path', d: 'M208 544 L214 574 Q216 584 201 585 L186 585 Q180 584 183 572 L188 544 Z' },
  },
  { className: 'body-detail-line', shape: { kind: 'line', x1: 170, y1: 88, x2: 170, y2: 544 } },
  { className: 'body-silhouette', shape: { kind: 'ellipse', cx: 143, cy: 422, rx: 14, ry: 13 } },
  { className: 'body-silhouette', shape: { kind: 'ellipse', cx: 197, cy: 422, rx: 14, ry: 13 } },
];

const FRONT_PELVIS_SILHOUETTE: SilhouetteShapeSpec = {
  className: 'body-silhouette',
  shape: { kind: 'path', d: 'M126 270 L214 270 L216 298 L170 322 L124 298 Z' },
};

export const STANDARD_BODY_MAP: BodyMapLayerSpec = {
  layer: 'standard',
  viewBox: BODY_MAP_VIEWBOX,
  views: {
    front: {
      ariaLabel: 'Interactive front human muscle diagram',
      silhouette: [TORSO_SILHOUETTE, ...SHARED_BASE_SILHOUETTE, FRONT_PELVIS_SILHOUETTE],
      regions: [
        {
          regionId: 'front-shoulders',
          muscleId: 'shoulders',
          shapes: [
            { kind: 'path', d: 'M120 96 Q98 100 92 128 Q90 144 102 152 L119 148 Q121 124 126 105 Z' },
            { kind: 'path', d: 'M220 96 Q242 100 248 128 Q250 144 238 152 L221 148 Q219 124 214 105 Z' },
          ],
        },
        {
          regionId: 'front-chest',
          muscleId: 'chest',
          shapes: [
            { kind: 'path', d: 'M126 105 L168 112 L168 164 Q146 170 120 157 Q118 130 126 105 Z' },
            { kind: 'path', d: 'M214 105 L172 112 L172 164 Q194 170 220 157 Q222 130 214 105 Z' },
          ],
        },
        {
          regionId: 'front-core',
          muscleId: 'core',
          shapes: [
            { kind: 'path', d: 'M125 166 Q148 175 170 171 Q192 175 215 166 L211 258 L170 278 L129 258 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 149, y1: 173, x2: 149, y2: 262, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 191, y1: 173, x2: 191, y2: 262, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 133, y1: 200, x2: 207, y2: 200, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 134, y1: 229, x2: 206, y2: 229, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'front-biceps',
          muscleId: 'biceps',
          shapes: [
            { kind: 'path', d: 'M100 154 L88 152 Q76 184 74 222 L95 224 Q106 196 109 162 Z' },
            { kind: 'path', d: 'M240 154 L252 152 Q264 184 266 222 L245 224 Q234 196 231 162 Z' },
          ],
        },
        {
          regionId: 'front-forearms',
          muscleId: 'forearms',
          shapes: [
            { kind: 'path', d: 'M74 228 L94 230 L80 295 L61 290 Z' },
            { kind: 'path', d: 'M266 228 L246 230 L260 295 L279 290 Z' },
          ],
        },
        {
          regionId: 'front-quads',
          muscleId: 'quads',
          shapes: [
            { kind: 'path', d: 'M122 292 L166 320 L158 412 L127 412 Q112 356 122 292 Z' },
            { kind: 'path', d: 'M218 292 L174 320 L182 412 L213 412 Q228 356 218 292 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 143, y1: 322, x2: 142, y2: 405, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 197, y1: 322, x2: 198, y2: 405, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'front-calves',
          muscleId: 'calves',
          shapes: [
            { kind: 'path', d: 'M127 434 L158 434 Q162 478 153 542 L131 542 Q121 486 127 434 Z' },
            { kind: 'path', d: 'M213 434 L182 434 Q178 478 187 542 L209 542 Q219 486 213 434 Z' },
          ],
        },
      ],
    },
    back: {
      ariaLabel: 'Interactive back human muscle diagram',
      silhouette: [TORSO_SILHOUETTE, ...SHARED_BASE_SILHOUETTE],
      regions: [
        {
          regionId: 'back-shoulders',
          muscleId: 'shoulders',
          shapes: [
            { kind: 'path', d: 'M120 96 Q98 100 92 128 Q90 144 102 152 L119 148 Q121 124 126 105 Z' },
            { kind: 'path', d: 'M220 96 Q242 100 248 128 Q250 144 238 152 L221 148 Q219 124 214 105 Z' },
          ],
        },
        {
          regionId: 'back-upper-back-lats',
          muscleId: 'upper-back-lats',
          shapes: [
            { kind: 'path', d: 'M156 88 L184 88 L216 104 L217 152 L198 206 L170 212 L142 206 L123 152 L124 104 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 170, y1: 92, x2: 170, y2: 210, strokeOpacity: 0.3, strokeWidth: 1 },
            { kind: 'path', d: 'M135 128 L166 148 M205 128 L174 148', strokeOpacity: 0.26, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'back-lower-back',
          muscleId: 'lower-back',
          shapes: [{ kind: 'path', d: 'M142 212 L198 212 L208 262 L170 266 L132 262 Z' }],
          detailLines: [
            { kind: 'line', x1: 170, y1: 214, x2: 170, y2: 264, strokeOpacity: 0.3, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'back-triceps',
          muscleId: 'triceps',
          shapes: [
            { kind: 'path', d: 'M100 154 L88 152 Q76 184 74 222 L95 224 Q106 196 109 162 Z' },
            { kind: 'path', d: 'M240 154 L252 152 Q264 184 266 222 L245 224 Q234 196 231 162 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 90, y1: 168, x2: 86, y2: 214, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 250, y1: 168, x2: 254, y2: 214, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'back-forearms',
          muscleId: 'forearms',
          shapes: [
            { kind: 'path', d: 'M74 228 L94 230 L80 295 L61 290 Z' },
            { kind: 'path', d: 'M266 228 L246 230 L260 295 L279 290 Z' },
          ],
        },
        {
          regionId: 'back-glutes',
          muscleId: 'glutes',
          shapes: [
            { kind: 'path', d: 'M128 266 L169 270 L169 326 Q142 332 120 314 Q118 286 128 266 Z' },
            { kind: 'path', d: 'M212 266 L171 270 L171 326 Q198 332 220 314 Q222 286 212 266 Z' },
          ],
        },
        {
          regionId: 'back-hamstrings',
          muscleId: 'hamstrings',
          shapes: [
            { kind: 'path', d: 'M121 322 Q146 336 167 330 L158 412 L127 412 Q114 366 121 322 Z' },
            { kind: 'path', d: 'M219 322 Q194 336 173 330 L182 412 L213 412 Q226 366 219 322 Z' },
          ],
        },
        {
          regionId: 'back-calves',
          muscleId: 'calves',
          shapes: [
            { kind: 'path', d: 'M128 434 L158 434 Q167 472 152 542 L132 542 Q118 478 128 434 Z' },
            { kind: 'path', d: 'M212 434 L182 434 Q173 472 188 542 L208 542 Q222 478 212 434 Z' },
          ],
          detailLines: [
            { kind: 'path', d: 'M143 438 L143 488 M197 438 L197 488', strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
      ],
    },
  },
};
