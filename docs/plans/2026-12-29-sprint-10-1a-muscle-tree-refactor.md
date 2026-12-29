# Sprint 10.1-A — Tree Schema, Helpers & Declarative `Basic` Map Refactor Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `subagent-driven-development` (recommended) or `executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the interactive `Basic` (`standard`) body map to declarative SVG path specs, add cycle-safe hierarchical muscle-tree helpers with deduplicated exercise roll-ups, fix stale `"POC"` / `"next batch"` strings, and upgrade schema validation to verify muscle-tree and SVG-layer integrity — with zero visual regression to the live 24-exercise v1 app.

**Architecture:** Extract all hardcoded SVG geometry from `src/components/body-map/BodyMapSvg.tsx` verbatim into `src/data/body-map/standard.ts` sharing `viewBox="0 0 340 600"`. Add pure, zero-runtime-import TypeScript tree and validation helpers in `src/lib/muscleTree.ts`, covered by Node 24's built-in `node --test` runner (no new npm dependencies). Wire `src/data/exercises.ts`, `BodyMapSvg.tsx`, and `scripts/validate-data.mjs` to consume the declarative spec and tree helpers while preserving existing v1 URLs, primary counts (`2` per muscle), and visual styling.

**Tech Stack:** React 19, Vite 7, Tailwind CSS v4, TypeScript 5.9 (`strict`), Node.js v24.12.0 native type-stripping + `node:test` + `node:assert/strict` (zero added dependencies, \$0 static hosting preserved).

---

## Scope Check

- **In scope (Sprint 10.1-A):**
  1. Tree-ready types (`StandardMuscleId`, `SvgShapeSpec`, `BodyMapRegionSpec`, `BodyMapLayerSpec`) in `src/types/exercise.ts`.
  2. Pure muscle-tree, roll-up, primary vs. secondary/stabilizer matching, and tree/layer validation helpers in `src/lib/muscleTree.ts` with unit tests in `tests/muscleTree.test.ts`.
  3. Verbatim extraction of `Basic` (`standard`) SVG silhouette + 12 muscle regions into `src/data/body-map/standard.ts`.
  4. Declarative `BodyMapSvg.tsx` rendering (with optional `layerSpec` prop ready for Sprint 10.1-B/C) + honest `aria-label` fix replacing `"live POC guide"` / `"Planned in v1 batch"`.
  5. `src/data/exercises.ts` delegating primary/secondary/roll-up queries to `muscleTree.ts` while preserving existing exports and counts.
  6. Targeted stale-copy cleanup in `src/pages/ExerciseDetailPage.tsx` (`"3 live POC guides"`) and `src/pages/HomePage.tsx` (`"Planned in next batch"` / `"Next batch"` when an active equipment filter yields `0` matches).
  7. Upgrade `scripts/validate-data.mjs` to import `src/data/muscles.ts`, `src/data/body-map/standard.ts`, and `src/lib/muscleTree.ts` directly and validate tree integrity, unique region IDs, layer view coverage, `primaryMuscle`, and `activations[].muscleId`.
  8. Full automated + browser visual regression verification.
- **Explicitly out of scope (later sprints):**
  - Sprint 10.1-B: `Intermediate` (~22–24 region) body map, `Basic | Intermediate | Advanced` UI selector, `?layer=` query sync, `Also Trains (Secondary / Stabilizer)` UI section on `/muscles/:muscleId`, and remapping the 24 exercises' `activations[]` to leaf IDs.
  - Sprint 10.1-C: `Advanced` (~36–40 muscle) map, `Full | Upper | Core | Legs` zoom pills, and Wave 2 exercises.
  - Section 11: Light/Dark mode toggle, Clean Vector primary body shape tweaks, and pending `lying-leg-curl.webp` image plate.
  - Do **not** modify `docs/2026-12-22-muscleguru-poc-wireframe-plan.md`, `wireframes/muscleguru-lofi-wireframe.html`, or any file in `src/data/exercises/`.

## File Structure

| Action | File | Responsibility |
| --- | --- | --- |
| Modify | `src/types/exercise.ts` | Rename 12-member union to `StandardMuscleId` (re-export as `MuscleId`) and add `SvgShapeSpec`, `SilhouetteShapeSpec`, `BodyMapRegionSpec`, `BodyMapLayerSpec`. |
| Create | `src/lib/muscleTree.ts` | Pure, zero-runtime-import helpers: `buildMuscleIndex`, `getAncestors`, `getDescendants`, `getSubtreeIds`, `getExercisesForMuscle`, `validateMuscleTree`, `validateBodyMapLayer`. |
| Create | `tests/muscleTree.test.ts` | Node 24 native unit tests verifying ancestor/descendant traversal, cycle safety, slug-deduplicated primary vs. secondary roll-ups, filters, tree validation, and `STANDARD_BODY_MAP` integrity. |
| Modify | `package.json` | Add `"test:tree": "node --test tests/muscleTree.test.ts"` script (no dependency changes). |
| Create | `src/data/body-map/standard.ts` | Declarative `STANDARD_BODY_MAP: BodyMapLayerSpec` containing the exact `viewBox="0 0 340 600"` silhouette and 12 muscle-region paths extracted verbatim from `BodyMapSvg.tsx`. |
| Modify | `src/components/body-map/BodyMapSvg.tsx` | Render any `BodyMapLayerSpec` (defaulting to `STANDARD_BODY_MAP`), add `data-region`, and replace stale `"POC guide"` / `"Planned in v1 batch"` `aria-label`. |
| Modify | `src/data/exercises.ts` | Add `getMuscleExerciseMatches` and `countSecondaryExercisesForMuscle`; route `countExercisesForMuscle` through `muscleTree.ts` while preserving `primary`-only v1 counts. |
| Modify | `src/pages/ExerciseDetailPage.tsx` | Replace stale `"3 live POC guides"` string at line 32 with `${EXERCISES.length} live exercise guides`. |
| Modify | `src/pages/HomePage.tsx` | Replace stale `"Planned in next batch"` (line 156) and `"Next batch"` (line 236) with honest filter-aware zero-match copy. |
| Modify | `scripts/validate-data.mjs` | Import `MUSCLES`, `STANDARD_BODY_MAP`, and validators directly via Node 24; validate muscle tree, SVG layer coverage/uniqueness, `primaryMuscle`, `activations[].muscleId`, and `activations[].role`. |

---

### Task 1: Add Tree-Ready Muscle & Declarative Body-Map Types

**Files:**
- Modify: `src/types/exercise.ts:1-20`

- [ ] **Step 1: Update `src/types/exercise.ts` with `StandardMuscleId` and declarative SVG layer types**

Keep `MuscleId` strictly equal to `StandardMuscleId` in Sprint 10.1-A so `MUSCLE_MAP` and all 24 existing exercises retain full compile-time checking. Add the declarative shape/region/layer types right after `MapLayer`.

Replace lines `1–19` of `src/types/exercise.ts`:

```ts
export type StandardMuscleId =
  | 'chest'
  | 'upper-back-lats'
  | 'lower-back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'core'
  | 'glutes'
  | 'quads'
  | 'hamstrings'
  | 'calves';

// Expands in Sprint 10.1-B ('intermediate') and 10.1-C ('detailed')
// while keeping all 12 StandardMuscleId URLs backward-compatible.
export type MuscleId = StandardMuscleId;

export type BodyView = 'front' | 'back';

// Progressive body-map granularity levels (v1 ships 'standard';
// 'intermediate' and 'detailed' expand in Sprints 10.1-B/C;
// 'joints' lives in the Section 10.2 Stretches & Mobility section).
export type MapLayer = 'standard' | 'intermediate' | 'detailed' | 'joints';

export type SvgShapeSpec =
  | {
      kind: 'path';
      d: string;
      fill?: string;
      stroke?: string;
      strokeOpacity?: number;
      strokeWidth?: number;
    }
  | {
      kind: 'line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      stroke?: string;
      strokeOpacity?: number;
      strokeWidth?: number;
    }
  | { kind: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { kind: 'rect'; x: number; y: number; width: number; height: number; rx?: number };

export interface SilhouetteShapeSpec {
  shape: SvgShapeSpec;
  className: 'body-silhouette' | 'body-detail-line';
}

export interface BodyMapRegionSpec {
  regionId: string;
  muscleId: MuscleId;
  shapes: SvgShapeSpec[];
  detailLines?: SvgShapeSpec[];
}

export interface BodyMapLayerSpec {
  layer: MapLayer;
  viewBox: string;
  views: Record<
    BodyView,
    {
      ariaLabel: string;
      silhouette: SilhouetteShapeSpec[];
      regions: BodyMapRegionSpec[];
    }
  >;
}
```

- [ ] **Step 2: Run typecheck to verify zero regressions**

Run: `npm run typecheck`
Expected: Exit code `0` with no errors.

- [ ] **Step 3: Commit**

```bash
git add src/types/exercise.ts
git commit -m "feat: add tree-ready muscle and declarative body-map types"
```

---

### Task 2: Implement Pure Muscle-Tree Helpers & Validation (TDD)

**Files:**
- Create: `tests/muscleTree.test.ts`
- Create: `src/lib/muscleTree.ts`
- Modify: `package.json:6-12`

> **Why `node:test` with zero new packages?** Node v24.12.0 runs `.ts` files natively by stripping `import type` statements. Keeping `src/lib/muscleTree.ts` free of runtime imports means it executes identically in Vite, `tsc`, `node --test`, and `scripts/validate-data.mjs`. Because `tsconfig.json` has `"include": ["src"]`, `tests/muscleTree.test.ts` does not require `@types/node`.

- [ ] **Step 1: Add `test:tree` script to `package.json`**

Replace the `"scripts"` block in `package.json`:

```json
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit",
    "test:tree": "node --test tests/muscleTree.test.ts",
    "test:schema": "node scripts/validate-data.mjs"
  },
```

- [ ] **Step 2: Write the failing unit tests in `tests/muscleTree.test.ts`**

Create `tests/muscleTree.test.ts` covering 3-level ancestor/descendant traversal, cycle safety, deduplicated primary vs. secondary roll-ups (including primary-wins deduplication across sibling descendants), equipment/difficulty filters, `validateMuscleTree`, and `validateBodyMapLayer`:

```ts
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getAncestors,
  getDescendants,
  getExercisesForMuscle,
  getSubtreeIds,
  validateBodyMapLayer,
  validateMuscleTree,
} from '../src/lib/muscleTree.ts';
import { MUSCLES } from '../src/data/muscles.ts';

const SAMPLE_TREE = [
  { id: 'upper-back-lats', views: ['back'] as const, mapLayer: 'standard' as const },
  {
    id: 'traps',
    parentMuscleId: 'upper-back-lats',
    views: ['front', 'back'] as const,
    mapLayer: 'intermediate' as const,
  },
  {
    id: 'upper-traps',
    parentMuscleId: 'traps',
    views: ['front', 'back'] as const,
    mapLayer: 'detailed' as const,
  },
  {
    id: 'lats',
    parentMuscleId: 'upper-back-lats',
    views: ['back'] as const,
    mapLayer: 'intermediate' as const,
  },
  { id: 'shoulders', views: ['front', 'back'] as const, mapLayer: 'standard' as const },
  {
    id: 'lateral-deltoid',
    parentMuscleId: 'shoulders',
    views: ['front', 'back'] as const,
    mapLayer: 'intermediate' as const,
  },
];

const SAMPLE_EXERCISES = [
  {
    slug: 'lat-pulldown',
    primaryMuscle: 'lats',
    equipment: 'cable' as const,
    difficulty: 'beginner' as const,
    activations: [
      { muscleId: 'lats', role: 'primary' as const },
      { muscleId: 'upper-traps', role: 'secondary' as const },
    ],
  },
  {
    slug: 'barbell-shrug',
    primaryMuscle: 'upper-traps',
    equipment: 'barbell' as const,
    difficulty: 'beginner' as const,
    activations: [
      { muscleId: 'upper-traps', role: 'primary' as const },
      { muscleId: 'lats', role: 'stabilizer' as const },
    ],
  },
  {
    slug: 'lateral-raise',
    primaryMuscle: 'lateral-deltoid',
    equipment: 'dumbbells' as const,
    difficulty: 'beginner' as const,
    activations: [
      { muscleId: 'lateral-deltoid', role: 'primary' as const },
      { muscleId: 'upper-traps', role: 'stabilizer' as const },
    ],
  },
];

describe('muscleTree hierarchy helpers', () => {
  it('returns ancestors ordered closest-parent to root', () => {
    const ancestors = getAncestors('upper-traps', SAMPLE_TREE);
    assert.deepEqual(
      ancestors.map((m) => m.id),
      ['traps', 'upper-back-lats'],
    );
    assert.deepEqual(getAncestors('upper-back-lats', SAMPLE_TREE), []);
    assert.deepEqual(getAncestors('missing', SAMPLE_TREE), []);
  });

  it('returns descendants breadth-first and includes self in getSubtreeIds', () => {
    const descendants = getDescendants('upper-back-lats', SAMPLE_TREE);
    assert.deepEqual(
      descendants.map((m) => m.id),
      ['traps', 'lats', 'upper-traps'],
    );
    assert.deepEqual([...getSubtreeIds('traps', SAMPLE_TREE)].sort(), ['traps', 'upper-traps']);
  });

  it('guards against cycles without infinite loops', () => {
    const cyclic = [
      { id: 'a', parentMuscleId: 'b', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'b', parentMuscleId: 'a', views: ['front'] as const, mapLayer: 'standard' as const },
    ];
    assert.deepEqual(
      getAncestors('a', cyclic).map((m) => m.id),
      ['b'],
    );
    assert.deepEqual(
      getDescendants('a', cyclic).map((m) => m.id),
      ['b'],
    );
  });
});

describe('getExercisesForMuscle roll-up & classification', () => {
  it('deduplicates parent roll-ups by slug and lets primary beat secondary/stabilizer', () => {
    const matches = getExercisesForMuscle('upper-back-lats', SAMPLE_EXERCISES, SAMPLE_TREE);
    assert.deepEqual(
      matches.primary.map((e) => e.slug),
      ['lat-pulldown', 'barbell-shrug'],
    );
    assert.deepEqual(
      matches.secondary.map((e) => e.slug),
      ['lateral-raise'],
    );
    assert.deepEqual(
      matches.all.map((e) => e.slug),
      ['lat-pulldown', 'barbell-shrug', 'lateral-raise'],
    );
  });

  it('returns secondary/stabilizer matches for sub-muscles with no primary exercises', () => {
    const matches = getExercisesForMuscle('lats', SAMPLE_EXERCISES, SAMPLE_TREE);
    assert.deepEqual(
      matches.primary.map((e) => e.slug),
      ['lat-pulldown'],
    );
    assert.deepEqual(
      matches.secondary.map((e) => e.slug),
      ['barbell-shrug'],
    );
  });

  it('supports equipment and difficulty filters cleanly', () => {
    const filtered = getExercisesForMuscle('upper-back-lats', SAMPLE_EXERCISES, SAMPLE_TREE, {
      equipment: 'dumbbells',
      difficulty: 'beginner',
    });
    assert.deepEqual(filtered.primary, []);
    assert.deepEqual(
      filtered.secondary.map((e) => e.slug),
      ['lateral-raise'],
    );
  });
});

describe('validateMuscleTree', () => {
  it('passes for the real 12-muscle v1 list and valid synthetic hierarchy', () => {
    assert.deepEqual(validateMuscleTree(MUSCLES), []);
    assert.deepEqual(validateMuscleTree(SAMPLE_TREE), []);
  });

  it('catches duplicate IDs, broken parents, self-parents, cycles, and empty views', () => {
    const broken = [
      { id: 'dup', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'dup', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'orphan', parentMuscleId: 'ghost', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'self', parentMuscleId: 'self', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'c1', parentMuscleId: 'c2', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'c2', parentMuscleId: 'c1', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'noview', views: [] as const, mapLayer: 'standard' as const },
    ];
    const errors = validateMuscleTree(broken);
    assert.ok(errors.some((e) => e.includes('Duplicate muscle id: dup')));
    assert.ok(errors.some((e) => e.includes('broken parentMuscleId "ghost"')));
    assert.ok(errors.some((e) => e.includes('cannot reference itself')));
    assert.ok(errors.some((e) => e.includes('Cycle detected')));
    assert.ok(errors.some((e) => e.includes('must declare at least one view')));
  });
});

describe('validateBodyMapLayer', () => {
  it('catches duplicate regionId, unknown muscleId, empty shapes, and view mismatches', () => {
    const testMuscles = [
      { id: 'chest', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'traps', views: ['front', 'back'] as const, mapLayer: 'standard' as const },
    ];
    const invalidSpec = {
      layer: 'standard' as const,
      viewBox: '0 0 340 600',
      views: {
        front: {
          ariaLabel: 'Front',
          silhouette: [],
          regions: [
            { regionId: 'r1', muscleId: 'chest' as const, shapes: [{ kind: 'path' as const, d: 'M0 0' }] },
            { regionId: 'r1', muscleId: 'ghost' as 'chest', shapes: [] },
          ],
        },
        back: {
          ariaLabel: 'Back',
          silhouette: [],
          regions: [
            { regionId: 'b1', muscleId: 'chest' as const, shapes: [{ kind: 'path' as const, d: 'M0 0' }] },
          ],
        },
      },
    };
    const errors = validateBodyMapLayer(invalidSpec, testMuscles);
    assert.ok(errors.some((e) => e.includes('Duplicate regionId "r1"')));
    assert.ok(errors.some((e) => e.includes('unknown muscleId "ghost"')));
    assert.ok(errors.some((e) => e.includes('no shapes')));
    assert.ok(errors.some((e) => e.includes('unexpectedly renders "chest"')));
    assert.ok(errors.some((e) => e.includes('missing expected region for "traps"')));
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm run test:tree`
Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `../src/lib/muscleTree.ts`.

- [ ] **Step 4: Write minimal implementation in `src/lib/muscleTree.ts`**

Create `src/lib/muscleTree.ts`:

```ts
import type { BodyMapLayerSpec, BodyView, Difficulty, Equipment, MapLayer, MuscleRole } from '../types/exercise';

export interface MuscleNodeLike {
  id: string;
  parentMuscleId?: string;
  views?: readonly BodyView[];
  mapLayer?: MapLayer;
}

export interface MuscleExerciseLike {
  slug: string;
  primaryMuscle: string;
  equipment: Equipment;
  difficulty: Difficulty;
  activations: readonly { muscleId: string; role: MuscleRole }[];
}

export interface ExerciseMatchOptions {
  equipment?: 'all' | Equipment;
  difficulty?: 'all' | Difficulty;
}

export interface MuscleExerciseMatches<TExercise extends MuscleExerciseLike> {
  primary: TExercise[];
  secondary: TExercise[];
  all: TExercise[];
}

export function buildMuscleIndex<T extends MuscleNodeLike>(muscles: readonly T[]): Map<string, T> {
  const index = new Map<string, T>();
  for (const muscle of muscles) {
    index.set(muscle.id, muscle);
  }
  return index;
}

export function getAncestors<T extends MuscleNodeLike>(muscleId: string, muscles: readonly T[]): T[] {
  const index = buildMuscleIndex(muscles);
  const start = index.get(muscleId);
  if (!start) return [];

  const ancestors: T[] = [];
  const visited = new Set<string>([muscleId]);
  let parentId = start.parentMuscleId;

  while (parentId && !visited.has(parentId)) {
    const parent = index.get(parentId);
    if (!parent) break;
    ancestors.push(parent);
    visited.add(parent.id);
    parentId = parent.parentMuscleId;
  }

  return ancestors;
}

export function getDescendants<T extends MuscleNodeLike>(muscleId: string, muscles: readonly T[]): T[] {
  const childrenByParent = new Map<string, T[]>();
  for (const muscle of muscles) {
    if (!muscle.parentMuscleId) continue;
    const list = childrenByParent.get(muscle.parentMuscleId) ?? [];
    list.push(muscle);
    childrenByParent.set(muscle.parentMuscleId, list);
  }

  const descendants: T[] = [];
  const visited = new Set<string>([muscleId]);
  const queue: string[] = [muscleId];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const children = childrenByParent.get(currentId) ?? [];
    for (const child of children) {
      if (visited.has(child.id)) continue;
      visited.add(child.id);
      descendants.push(child);
      queue.push(child.id);
    }
  }

  return descendants;
}

export function getSubtreeIds<T extends MuscleNodeLike>(muscleId: string, muscles: readonly T[]): Set<string> {
  const ids = new Set<string>([muscleId]);
  for (const desc of getDescendants(muscleId, muscles)) {
    ids.add(desc.id);
  }
  return ids;
}

export function getExercisesForMuscle<TExercise extends MuscleExerciseLike, TMuscle extends MuscleNodeLike>(
  muscleId: string,
  exercises: readonly TExercise[],
  muscles: readonly TMuscle[],
  options: ExerciseMatchOptions = {},
): MuscleExerciseMatches<TExercise> {
  const { equipment = 'all', difficulty = 'all' } = options;
  const subtree = getSubtreeIds(muscleId, muscles);

  const primary: TExercise[] = [];
  const secondary: TExercise[] = [];
  const primarySlugs = new Set<string>();
  const secondarySlugs = new Set<string>();

  for (const ex of exercises) {
    if (equipment !== 'all' && ex.equipment !== equipment) continue;
    if (difficulty !== 'all' && ex.difficulty !== difficulty) continue;

    const isPrimary =
      subtree.has(ex.primaryMuscle) ||
      ex.activations.some((act) => act.role === 'primary' && subtree.has(act.muscleId));

    if (isPrimary) {
      if (!primarySlugs.has(ex.slug)) {
        primarySlugs.add(ex.slug);
        primary.push(ex);
      }
      continue;
    }

    const isSecondaryOrStabilizer = ex.activations.some(
      (act) => (act.role === 'secondary' || act.role === 'stabilizer') && subtree.has(act.muscleId),
    );

    if (isSecondaryOrStabilizer && !secondarySlugs.has(ex.slug)) {
      secondarySlugs.add(ex.slug);
      secondary.push(ex);
    }
  }

  return {
    primary,
    secondary,
    all: [...primary, ...secondary],
  };
}

export function validateMuscleTree<T extends MuscleNodeLike>(muscles: readonly T[]): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const index = new Map<string, T>();

  for (const muscle of muscles) {
    if (seenIds.has(muscle.id)) {
      errors.push(`Duplicate muscle id: ${muscle.id}`);
    } else {
      seenIds.add(muscle.id);
      index.set(muscle.id, muscle);
    }

    if (muscle.views && muscle.views.length === 0) {
      errors.push(`Muscle "${muscle.id}" must declare at least one view`);
    }
  }

  for (const muscle of index.values()) {
    if (!muscle.parentMuscleId) continue;

    if (muscle.parentMuscleId === muscle.id) {
      errors.push(`Muscle "${muscle.id}" parentMuscleId cannot reference itself`);
      continue;
    }

    if (!index.has(muscle.parentMuscleId)) {
      errors.push(`Muscle "${muscle.id}" has broken parentMuscleId "${muscle.parentMuscleId}"`);
      continue;
    }

    const path = new Set<string>([muscle.id]);
    let current = muscle.parentMuscleId;
    while (current) {
      if (path.has(current)) {
        errors.push(`Cycle detected in muscle tree involving "${muscle.id}" -> "${current}"`);
        break;
      }
      path.add(current);
      current = index.get(current)?.parentMuscleId ?? '';
    }
  }

  return errors;
}

export function validateBodyMapLayer<T extends MuscleNodeLike>(
  spec: BodyMapLayerSpec,
  muscles: readonly T[],
): string[] {
  const errors: string[] = [];
  const index = buildMuscleIndex(muscles);
  const views: BodyView[] = ['front', 'back'];

  for (const view of views) {
    const viewSpec = spec.views[view];
    const seenRegionIds = new Set<string>();
    const presentMuscleIds = new Set<string>();

    for (const region of viewSpec.regions) {
      if (seenRegionIds.has(region.regionId)) {
        errors.push(`Duplicate regionId "${region.regionId}" in ${spec.layer}/${view}`);
      } else {
        seenRegionIds.add(region.regionId);
      }

      if (region.shapes.length === 0) {
        errors.push(`Region "${region.regionId}" in ${spec.layer}/${view} has no shapes`);
      }

      const muscle = index.get(region.muscleId);
      if (!muscle) {
        errors.push(`Region "${region.regionId}" in ${spec.layer}/${view} references unknown muscleId "${region.muscleId}"`);
        continue;
      }

      presentMuscleIds.add(region.muscleId);
      if (muscle.views && !muscle.views.includes(view)) {
        errors.push(
          `Layer ${spec.layer}/${view} unexpectedly renders "${region.muscleId}" (declared views: ${muscle.views.join(', ')})`,
        );
      }
    }

    for (const muscle of muscles) {
      if (muscle.mapLayer !== spec.layer) continue;
      if (muscle.views?.includes(view) && !presentMuscleIds.has(muscle.id)) {
        errors.push(`Layer ${spec.layer}/${view} is missing expected region for "${muscle.id}"`);
      }
    }
  }

  return errors;
}
```

- [ ] **Step 5: Run tests and typecheck to verify pass**

Run: `npm run test:tree && npm run typecheck`
Expected: `npm run test:tree` passes all 9 tests (`fail 0`); `tsc --noEmit` exits `0`.

- [ ] **Step 6: Commit**

```bash
git add package.json src/lib/muscleTree.ts tests/muscleTree.test.ts
git commit -m "feat: add muscle-tree roll-up and validation helpers with tests"
```

---

### Task 3: Extract Declarative `Basic` (`standard`) SVG Map Spec

**Files:**
- Create: `src/data/body-map/standard.ts`
- Modify: `tests/muscleTree.test.ts` (add live `STANDARD_BODY_MAP` integrity test)

Every single coordinate, `d` string, `strokeOpacity`, `strokeWidth`, and top-to-bottom paint/tab order is copied **verbatim** from the current `src/components/body-map/BodyMapSvg.tsx` so visual output is pixel-identical.

- [ ] **Step 1: Add the `STANDARD_BODY_MAP` check to `tests/muscleTree.test.ts`**

Append an import and test to `tests/muscleTree.test.ts`:

```ts
// Add at top of tests/muscleTree.test.ts right after the MUSCLES import:
import { STANDARD_BODY_MAP } from '../src/data/body-map/standard.ts';
```

And append at the bottom of `tests/muscleTree.test.ts`:

```ts
describe('STANDARD_BODY_MAP spec', () => {
  it('covers all 12 standard muscles on their declared views using the unified viewBox', () => {
    assert.equal(STANDARD_BODY_MAP.viewBox, '0 0 340 600');
    assert.deepEqual(validateBodyMapLayer(STANDARD_BODY_MAP, MUSCLES), []);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test:tree`
Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `../src/data/body-map/standard.ts`.

- [ ] **Step 3: Create `src/data/body-map/standard.ts`**

Create `src/data/body-map/standard.ts`:

```ts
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
```

- [ ] **Step 4: Run tests and typecheck to verify pass**

Run: `npm run test:tree && npm run typecheck`
Expected: `npm run test:tree` passes all 10 tests (`fail 0`); `tsc --noEmit` exits `0`.

- [ ] **Step 5: Commit**

```bash
git add src/data/body-map/standard.ts tests/muscleTree.test.ts
git commit -m "feat: extract Basic body-map SVG paths into declarative standard.ts"
```

---

### Task 4: Wire `src/data/exercises.ts` to Tree Roll-Up Helpers

**Files:**
- Modify: `src/data/exercises.ts:1-30`

Preserve `EXERCISES`, `V1_TARGET_EXERCISE_COUNT`, `getExerciseBySlug`, and `countExercisesForMuscle` (still counting **primary** matches for v1 parity). Expose `getMuscleExerciseMatches` and `countSecondaryExercisesForMuscle` so `BodyMapSvg` and Sprint 10.1-B reuse one single source of truth.

- [ ] **Step 1: Replace `src/data/exercises.ts`**

```ts
import type { Difficulty, Equipment, Exercise, MuscleId } from '../types/exercise';
import { getExercisesForMuscle, type MuscleExerciseMatches } from '../lib/muscleTree';
import { MUSCLES } from './muscles';
import { CHEST_EXERCISES } from './exercises/chest';
import { BACK_EXERCISES } from './exercises/back';
import { SHOULDERS_EXERCISES } from './exercises/shoulders';
import { ARMS_EXERCISES } from './exercises/arms';
import { CORE_EXERCISES } from './exercises/core';
import { LEGS_EXERCISES } from './exercises/legs';

export const V1_TARGET_EXERCISE_COUNT = 24;

export const EXERCISES: Exercise[] = [
  ...CHEST_EXERCISES,
  ...BACK_EXERCISES,
  ...SHOULDERS_EXERCISES,
  ...ARMS_EXERCISES,
  ...CORE_EXERCISES,
  ...LEGS_EXERCISES,
];

export function getExerciseBySlug(slug: string): Exercise | undefined {
  return EXERCISES.find((ex) => ex.slug === slug);
}

export function getMuscleExerciseMatches(
  muscleId: MuscleId,
  equipment: 'all' | Equipment = 'all',
  difficulty: 'all' | Difficulty = 'all',
): MuscleExerciseMatches<Exercise> {
  return getExercisesForMuscle(muscleId, EXERCISES, MUSCLES, { equipment, difficulty });
}

export function countExercisesForMuscle(muscleId: MuscleId | 'all', equipment: 'all' | Equipment): number {
  if (muscleId === 'all') {
    return EXERCISES.filter((ex) => equipment === 'all' || ex.equipment === equipment).length;
  }
  return getMuscleExerciseMatches(muscleId, equipment).primary.length;
}

export function countSecondaryExercisesForMuscle(
  muscleId: MuscleId,
  equipment: 'all' | Equipment = 'all',
): number {
  return getMuscleExerciseMatches(muscleId, equipment).secondary.length;
}
```

- [ ] **Step 2: Run typecheck and schema check**

Run: `npm run typecheck && npm run test:schema`
Expected: Both exit `0`.

- [ ] **Step 3: Commit**

```bash
git add src/data/exercises.ts
git commit -m "refactor: delegate muscle exercise counts to tree roll-up helpers"
```

---

### Task 5: Refactor `BodyMapSvg.tsx` to Render Declaratively & Fix Stale Copy

**Files:**
- Modify: `src/components/body-map/BodyMapSvg.tsx`
- Modify: `src/pages/ExerciseDetailPage.tsx:28-36`
- Modify: `src/pages/HomePage.tsx:154-158,234-238`

- [ ] **Step 1: Replace `src/components/body-map/BodyMapSvg.tsx` with the declarative renderer**

Note: Keeps `layerSpec` optional (default `STANDARD_BODY_MAP`) so all existing callers work unchanged and Sprint 10.1-B/C can pass lazy-loaded specs directly. Fixes the stale `"live POC guide"` / `"Planned in v1 batch"` `aria-label` using real primary + secondary/stabilizer counts.

```tsx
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
```

- [ ] **Step 2: Fix stale `"3 live POC guides"` copy in `src/pages/ExerciseDetailPage.tsx`**

Replace line 32 of `src/pages/ExerciseDetailPage.tsx`:

```tsx
          <p className="text-sm text-ink-muted mb-4">
            Return to the muscle map or browse the {EXERCISES.length} live exercise guides.
          </p>
```

- [ ] **Step 3: Fix stale `"Planned in next batch"` / `"Next batch"` copy in `src/pages/HomePage.tsx`**

Replace lines 155–157 of `src/pages/HomePage.tsx`:

```tsx
                  <span className="font-mono text-[10px] uppercase font-semibold px-2 py-0.5 rounded border border-line-strong bg-surface-muted text-ink">
                    {previewCount > 0
                      ? `${previewCount} live guide${previewCount === 1 ? '' : 's'}`
                      : equipment === 'all'
                        ? '0 guides yet'
                        : `0 ${equipment} guides`}
                  </span>
```

Replace lines 235–237 of `src/pages/HomePage.tsx`:

```tsx
          <div className="font-mono text-[10px] text-slate-300">
            {previewMuscle.latinName} •{' '}
            {previewCount > 0
              ? `${previewCount} guide${previewCount === 1 ? '' : 's'}`
              : equipment === 'all'
                ? '0 guides yet'
                : `0 ${equipment}`}
          </div>
```

- [ ] **Step 4: Run typecheck and tests**

Run: `npm run typecheck && npm run test:tree`
Expected: Both exit `0`.

- [ ] **Step 5: Commit**

```bash
git add src/components/body-map/BodyMapSvg.tsx src/pages/ExerciseDetailPage.tsx src/pages/HomePage.tsx
git commit -m "refactor: render BodyMapSvg declaratively and remove stale POC labels"
```

---

### Task 6: Upgrade `scripts/validate-data.mjs` with Tree & SVG-Layer Checks

**Files:**
- Modify: `scripts/validate-data.mjs`

Replace regex-only muscle checks with direct imports of `MUSCLES`, `STANDARD_BODY_MAP`, `validateMuscleTree`, and `validateBodyMapLayer`. Add checks that every exercise's `primaryMuscle`, every `activations[].muscleId`, and every `activations[].role` is valid against the live `MUSCLES` set.

- [ ] **Step 1: Update `scripts/validate-data.mjs`**

Replace the contents of `scripts/validate-data.mjs`:

```js
import fs from 'node:fs';
import path from 'node:path';
import { MUSCLES } from '../src/data/muscles.ts';
import { STANDARD_BODY_MAP } from '../src/data/body-map/standard.ts';
import { validateBodyMapLayer, validateMuscleTree } from '../src/lib/muscleTree.ts';

const root = process.cwd();
const exercisesDir = path.join(root, 'src', 'data', 'exercises');

const exerciseFiles = fs
  .readdirSync(exercisesDir)
  .filter((f) => f.endsWith('.ts'))
  .sort();

const combinedExercisesSrc = exerciseFiles
  .map((f) => fs.readFileSync(path.join(exercisesDir, f), 'utf8'))
  .join('\n');

const failures = [];

// 1. Validate muscle-tree integrity (unique IDs, valid parentMuscleId, no cycles, non-empty views)
for (const err of validateMuscleTree(MUSCLES)) {
  failures.push(`Muscle tree: ${err}`);
}

const muscleIds = new Set(MUSCLES.map((m) => m.id));
const validRoles = new Set(['primary', 'secondary', 'stabilizer']);

// 2. Validate declarative SVG body-map layer integrity (unique regionIds, view coverage, valid muscleIds)
for (const err of validateBodyMapLayer(STANDARD_BODY_MAP, MUSCLES)) {
  failures.push(`Body map layer: ${err}`);
}

// 3. Verify exercise slugs are unique
const slugMatches = [...combinedExercisesSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const uniqueSlugs = new Set(slugMatches);
if (slugMatches.length === 0) failures.push('No exercises found');
if (uniqueSlugs.size !== slugMatches.length) {
  const seen = new Set();
  for (const s of slugMatches) {
    if (seen.has(s)) failures.push(`Duplicate exercise slug: ${s}`);
    seen.add(s);
  }
}

// 4. Verify every primaryMuscle references a real muscle definition
const primaryMatches = [...combinedExercisesSrc.matchAll(/primaryMuscle:\s*'([^']+)'/g)].map((m) => m[1]);
if (primaryMatches.length !== slugMatches.length) {
  failures.push(`Expected ${slugMatches.length} primaryMuscle entries, found ${primaryMatches.length}`);
}
for (const id of primaryMatches) {
  if (!muscleIds.has(id)) {
    failures.push(`Invalid primaryMuscle reference: "${id}"`);
  }
}

// 5. Verify ready anatomy plates exist on disk; track queued pending plates transparently
const anatRegex = /anatomyImage:\s*\{([\s\S]*?)\}/g;
let readyPlates = 0;
let pendingPlates = 0;
let totalKb = 0;
for (const match of combinedExercisesSrc.matchAll(anatRegex)) {
  const block = match[1];
  const srcMatch = block.match(/src:\s*'(\/illustrations\/[^']+)'/);
  if (!srcMatch) {
    failures.push('anatomyImage block missing valid /illustrations/ src');
    continue;
  }
  const relUrl = srcMatch[1];
  const isPending = /status:\s*'pending'/.test(block);
  if (isPending) {
    pendingPlates++;
    console.log(`  asset queued (pending quota): ${relUrl}`);
    continue;
  }
  const filePath = path.join(root, 'public', relUrl.replace(/^\//, ''));
  if (!fs.existsSync(filePath)) {
    failures.push(`Missing illustration asset: ${filePath}`);
  } else {
    readyPlates++;
    const kb = Math.round(fs.statSync(filePath).size / 1024);
    totalKb += kb;
    console.log(`  asset ok: ${relUrl} (${kb} KB)`);
  }
}

// 6. Verify each exercise's activations sum to 100 and reference valid muscleIds + roles
const blockRegex = /slug:\s*'([^']+)'[\s\S]*?activations:\s*\[([\s\S]*?)\]/g;
for (const match of combinedExercisesSrc.matchAll(blockRegex)) {
  const slug = match[1];
  const block = match[2];
  const pcts = [...block.matchAll(/percentEstimate:\s*(\d+)/g)].map((m) => Number(m[1]));
  const sum = pcts.reduce((a, b) => a + b, 0);
  if (sum !== 100) {
    failures.push(`Exercise "${slug}" activation percentages sum to ${sum} (expected 100)`);
  }
  for (const actIdMatch of block.matchAll(/muscleId:\s*'([^']+)'/g)) {
    if (!muscleIds.has(actIdMatch[1])) {
      failures.push(`Exercise "${slug}" has invalid activation muscleId: "${actIdMatch[1]}"`);
    }
  }
  for (const roleMatch of block.matchAll(/role:\s*'([^']+)'/g)) {
    if (!validRoles.has(roleMatch[1])) {
      failures.push(`Exercise "${slug}" has invalid activation role: "${roleMatch[1]}"`);
    }
  }
}

// 7. Verify relatedSlugs resolve to real slugs
for (const match of combinedExercisesSrc.matchAll(/relatedSlugs:\s*\[([^\]]*)\]/g)) {
  const refs = [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!uniqueSlugs.has(ref)) {
      failures.push(`Broken relatedSlug reference: "${ref}"`);
    }
  }
}

// 8. Verify all vector pose keys exist in VectorPoseFrame.tsx
const poseFrameSrc = fs.readFileSync(
  path.join(root, 'src', 'components', 'exercise', 'VectorPoseFrame.tsx'),
  'utf8',
);
for (const match of combinedExercisesSrc.matchAll(/svgComponentKey:\s*'([^']+)'/g)) {
  const key = match[1];
  if (!poseFrameSrc.includes(`case '${key}':`)) {
    failures.push(`Missing VectorPoseFrame case for key: "${key}"`);
  }
}

// 9. Verify all source URLs start with https://
for (const match of combinedExercisesSrc.matchAll(/url:\s*'([^']+)'/g)) {
  if (!match[1].startsWith('https://')) {
    failures.push(`Non-HTTPS source URL: ${match[1]}`);
  }
}

if (failures.length > 0) {
  console.error('Schema validation FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(
  `Schema validation PASSED (${slugMatches.length} exercises across ${exerciseFiles.length} modules, ${MUSCLES.length} muscles, ${STANDARD_BODY_MAP.views.front.regions.length} front / ${STANDARD_BODY_MAP.views.back.regions.length} back SVG regions, ${readyPlates} ready plates = ${totalKb} KB, ${pendingPlates} queued pending).`,
);
```

- [ ] **Step 2: Run schema validator**

Run: `npm run test:schema`
Expected: `Schema validation PASSED (24 exercises across 6 modules, 12 muscles, 7 front / 8 back SVG regions, 23 ready plates = 739 KB, 1 queued pending).`

- [ ] **Step 3: Commit**

```bash
git add scripts/validate-data.mjs
git commit -m "test: validate muscle tree, SVG regions, and activation IDs in schema script"
```

---

### Task 7: Full Verification & Browser Regression QA

**Files:**
- None (verification only; fix anything uncovered before finishing)

- [ ] **Step 1: Run all automated checks together**

Run: `npm run test:tree && npm run test:schema && npm run typecheck && npm run build`
Expected: All 4 commands exit `0`; `dist/` builds cleanly (note the existing advisory warning that the un-gzipped JS bundle exceeds `500 kB` — expected until route/layer lazy-loading in Sprint 10.1-B/C).

- [ ] **Step 2: Browser visual & accessibility QA**

Start `npm run preview -- --host 127.0.0.1 --port 4179` as a daemon, then run the `browser` subagent to check:
1. `/` **Front** & **Back** body maps render identically with zero layout shift (`viewBox="0 0 340 600"`), no misaligned detail lines (`core`, `quads`, `upper-back-lats`, `lower-back`, `triceps`, `calves`), and hover + click still work.
2. Inspect rendered `aria-label` on `<g data-muscle="chest">` (`"Chest (2 guides)"`) and with **Barbell** filter active on a dimmed muscle (e.g., `<g data-muscle="biceps">` shows `"Biceps (0 barbell guides)"` or `"0 primary, N secondary/stabilizer barbell match..."` if trained secondarily — zero `"POC"` or `"batch"` wording), plus hover dock + tooltip text shows `"0 barbell guides"` / `"0 barbell"`.
3. Keyboard `Tab` order runs top-to-bottom on both Front and Back views (`shoulders → calves`).
4. `/muscles/chest`, `/muscles/calves`, and `/exercises/barbell-back-squat` (mini Front/Back maps color-coded properly!) render cleanly with zero console errors.
5. `/exercises/nonexistent-slug` renders `"Return to the muscle map or browse the 24 live exercise guides."` (zero `"3 live POC guides"`).
6. Desktop `1280×800` and mobile `375×812` show zero horizontal overflow.

- [ ] **Step 3: Stop preview server & verify clean git state**

Kill the background preview server task, then run:
`git status --short && git log -n 6 --oneline`
Expected: Clean working tree with the 5–6 scoped Sprint 10.1-A commits ready for review (push only when asked).

---

## Self-Review Checklist

- **Spec coverage (Section 10.1-F):**
  - Extract `standard.ts` SVG path specs out of `BodyMapSvg.tsx` → **Task 3 & Task 5**.
  - Fix stale `POC` aria-label at `BodyMapSvg.tsx:44` (plus related stale copy in `ExerciseDetailPage.tsx:32` and `HomePage.tsx:156,236`) → **Task 5**.
  - Add `parentMuscleId` tree helpers (`getDescendants`, `getAncestors`, deduplicated exercise roll-ups, primary vs. secondary/stabilizer matchers) → **Task 2 & Task 4**.
  - Add validator checks (no broken parents, no cycles, unique region IDs, all activation IDs valid) → **Task 2 & Task 6**.
- **Placeholder scan:** Zero `TBD`/`TODO` placeholders; every file path, coordinate, command, and expected output is concrete and verified against the current repo at `f9c79b2`.
- **Type consistency check:** `StandardMuscleId`, `MuscleId`, `SvgShapeSpec`, `SilhouetteShapeSpec`, `BodyMapRegionSpec`, `BodyMapLayerSpec` in Task 1 match Task 2 (`muscleTree.ts`), Task 3 (`standard.ts`), Task 5 (`BodyMapSvg.tsx`), and Task 6 (`validate-data.mjs`). `getMuscleExerciseMatches` and `countExercisesForMuscle` in Task 4 match Task 5.
