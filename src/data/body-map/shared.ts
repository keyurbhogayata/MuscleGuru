import type { MapZoomRegion, SilhouetteShapeSpec } from '../../types/exercise';

export const BODY_MAP_VIEWBOX = '0 0 340 600';

export const MAP_ZOOM_VIEWBOXES: Record<MapZoomRegion, string> = {
  full: BODY_MAP_VIEWBOX,
  upper: '30 65 280 245',
  core: '85 150 170 200',
  legs: '90 260 160 332',
};

export const MAP_ZOOM_OPTIONS: { id: MapZoomRegion; label: string }[] = [
  { id: 'full', label: 'Full' },
  { id: 'upper', label: 'Upper' },
  { id: 'core', label: 'Core' },
  { id: 'legs', label: 'Legs' },
];

export const TORSO_SILHOUETTE: SilhouetteShapeSpec = {
  className: 'body-silhouette',
  shape: {
    kind: 'path',
    d: 'M120 96 L157 88 L183 88 L220 96 L236 146 L216 250 L224 298 L170 318 L116 298 L124 250 L104 146 Z',
  },
};

// Shared neutral anatomy base reused across front/back views and future map layers
// (head, neck, hands, feet, dashed midline, and knee ovals).
export const SHARED_BASE_SILHOUETTE: readonly SilhouetteShapeSpec[] = [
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

export const FRONT_PELVIS_SILHOUETTE: SilhouetteShapeSpec = {
  className: 'body-silhouette',
  shape: { kind: 'path', d: 'M126 270 L214 270 L216 298 L170 322 L124 298 Z' },
};
