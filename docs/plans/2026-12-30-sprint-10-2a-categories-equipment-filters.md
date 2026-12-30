# Sprint 10.2-A: Multi-Category, Expanded Equipment Filters & Hold/Interval UX — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand MuscleGuru's schema, body map, directory, muscle pages, search, and validator to support multi-category movement filters (`All | Strength | Warm-Up | Stretches | Cardio | Yoga | …`), 8 equipment filters (adding `Kettlebells`, `Smith Machine`, and `Resistance Band`), clickable zero-count filter states, URL-synced filters, and hold/interval timing displays — keeping all 40 existing strength guides 100% green and untouched.

**Architecture:** All filtering logic stays pure inside `src/lib/muscleTree.ts` (zero runtime imports, Node 24 compatible) using a `matchesCategory()` helper that checks both `category` and optional `secondaryCategories[]` with strict `slug` deduplication. Option lists and human-readable label formatters live in `src/data/muscles.ts`, and a focused `CategoryFilterBar` component renders the primary pills plus the `…` (`More`) overflow popover across Home, `/exercises`, and `/muscles/:muscleId`. On Home (`/`), desktop keeps a compact 2-row ceiling while mobile (`< 640px`) collapses Category + Equipment into a `Filters` popover button so the center muscle diagram stays maximized.

**Tech Stack:** React 19, Vite 7, Tailwind CSS v4, TypeScript 5.9 (`strict`), React Router 7, Node 24 `node --test`.

---

## Confirmed Decisions & Out-of-Scope Backlog

- **Categories:** `All | Strength | Warm-Up | Stretches | Cardio | Yoga | …` (`…` opens **More categories**: `Recovery`, `Pilates`, `Mobility`, ready for future additions). One movement may belong to both `Warm-Up` and `Stretches` (via `category` + `secondaryCategories[]`) without duplicating its guide.
- **Equipment (8 total):** `Bodyweight`, `Dumbbells`, `Barbell`, `Cable`, `Machine`, **`Kettlebells`**, **`Smith Machine`**, **`Resistance Band`**.
- **Zero-count filter chips:** Visible and clickable with live `(0)` count, dimmed styling, and an honest *"0 guides yet for this filter — planned next"* empty state with `Clear Filters`.
- **Home layout:** Keep `[Front | Back]`, `[Basic | Intermediate | Advanced]`, and `[?]` on row 1; compact Category + Equipment controls on desktop, collapsible `Filters` popover button on mobile (`< 640px`).
- **URL query sync:** Shareable `?cat=...&eq=...&diff=...&layer=...` across `/exercises` and `/muscles/:muscleId` (and forwarding `?cat=&eq=&layer=` from Home).
- **Hold / Interval UX:** Optional `timingMode?: 'reps' | 'hold' | 'interval'`, `holdProfile`, and `intervalProfile` let `TempoTimeline` render honest hold/rest or work/rest bars for non-strength guides in Sprint 10.2-B.

### Explicit Backlog (NOT Part of Sprint 10.2-A)

1. **6 pending Wave 1/2 WebP anatomy plates** (`status: 'pending'`, quota-gated — reset expected ~`11:51 UTC` / `17:21 IST` on `2026-12-30`):
   - `prone-y-raise.webp` (`src/data/exercises/back.ts`) — *retry note: paint lower-trap V-triangle below scapulae vermilion red; keep broad lateral lats neutral cool gray.*
   - `cable-external-rotation.webp` (`src/data/exercises/back.ts`) — *retry note: use front-3/4 or pure side-front view so the cable stays clearly in front of the torso (never behind spine/glutes).*
   - `dumbbell-rear-delt-fly.webp` (`src/data/exercises/shoulders.ts`)
   - `side-lying-hip-abduction.webp` (`src/data/exercises/legs.ts`)
   - `side-lying-adductor-lift.webp` (`src/data/exercises/legs.ts`)
   - `wall-tibialis-raise.webp` (`src/data/exercises/legs.ts`)
2. **`Joints` interactive focus map** — kept completely separate from Category/Equipment filters and parked until joint anatomy details are gathered.
3. **Wave 3 movement guides** — tracked in [2026-12-30-sprint-10-2b-wave3-movement-guides.md](./2026-12-30-sprint-10-2b-wave3-movement-guides.md).
4. **Clearer primary body shapes** in Clean Vector diagrams (pending user exercise list).
5. **Section 10.3** (SEO prerendering, `sitemap.xml`, `JSON-LD` `HowTo`, bookmarks, print sheets, calculators) and **small UI text polish** (header/footer microcopy).

---

## File Map

| File | Responsibility |
| --- | --- |
| `src/types/exercise.ts` | Expand `ExerciseCategory`, `Equipment`; add `TimingMode`, `HoldProfile`, `IntervalProfile`, `secondaryCategories?`, `timingMode?`, `holdProfile?`, `intervalProfile?`. |
| `src/lib/muscleTree.ts` | Add `matchesCategory()` and `category?: 'all' \| ExerciseCategory` filter inside `getExercisesForMuscle()` (deduped by `slug`). |
| `src/data/muscles.ts` | Expand `EQUIPMENT_OPTIONS` (8 + `all`); add `PRIMARY_CATEGORY_OPTIONS`, `MORE_CATEGORY_OPTIONS`, `ALL_CATEGORY_OPTIONS`, `getCategoryLabel()`, `getEquipmentLabel()`. |
| `src/data/exercises.ts` | Extend `getMuscleExerciseMatches`, `countExercisesForMuscle`, `countSecondaryExercisesForMuscle`; add `countExercisesForCategory` and `countExercisesForEquipment`. |
| `tests/muscleTree.test.ts` | Add unit tests for `matchesCategory`, `secondaryCategories` zero double-counting, new `Equipment` values, and label helpers. |
| `scripts/validate-data.mjs` | Validate `category`, `secondaryCategories` (valid IDs, no duplicates, no self-reference), `equipment`, and `timingMode`/`holdProfile`/`intervalProfile`. |
| `src/components/exercise/CategoryFilterBar.tsx` *(new)* | Reusable `All \| Strength \| Warm-Up \| Stretches \| Cardio \| Yoga \| …` bar with accessible `More` overflow popover. |
| `src/components/exercise/TempoTimeline.tsx` | Support `reps` (default), `hold`, and `interval` timing displays without fake eccentric/concentric seconds. |
| `src/components/exercise/ExerciseCard.tsx` | Show human labels via `getCategoryLabel`/`getEquipmentLabel` + optional `+N` indicator for `secondaryCategories`. |
| `src/components/body-map/BodyMapSvg.tsx` | Add `categoryFilter?: 'all' \| ExerciseCategory` prop so Home highlights/dims regions accurately across both filters. |
| `src/pages/HomePage.tsx` | Keep row 1 compact; add Category + Equipment desktop strip and mobile `Filters` popover; forward `?cat=&eq=&layer=` on muscle navigation. |
| `src/pages/ExercisesDirectoryPage.tsx` | Add Category (`CategoryFilterBar`), expanded 8-gear Equipment, and Difficulty rows with URL query sync (`?cat=&eq=&diff=`). |
| `src/pages/MuscleDetailPage.tsx` | Add Category row (`CategoryFilterBar`), URL query sync (`?cat=&eq=&diff=&layer=`), preserve query params in breadcrumbs, and honest zero-match copy. |
| `src/pages/ExerciseDetailPage.tsx` | Render human category/equipment labels, secondary category badges, and pass `timingMode`/`holdProfile`/`intervalProfile` to `TempoTimeline`. |
| `src/components/layout/SearchModal.tsx` | Match `secondaryCategories`, `getCategoryLabel()`, and `getEquipmentLabel()` during instant search. |

---

### Task 1: Expand Types, Pure Category Matching & Label Helpers

**Files:**
- Modify: `src/types/exercise.ts`
- Modify: `src/lib/muscleTree.ts`
- Modify: `src/data/muscles.ts`
- Modify: `src/data/exercises.ts`
- Test: `tests/muscleTree.test.ts`

- [ ] **Step 1: Write failing tests in `tests/muscleTree.test.ts`**

Add these imports at the top of `tests/muscleTree.test.ts`:
```ts
import {
  getAncestors,
  getDescendants,
  getExercisesForMuscle,
  getSubtreeIds,
  matchesCategory,
  muscleAppearsOnLayer,
  resolveRoleMapForLayer,
  validateBodyMapLayer,
  validateMuscleTree,
} from '../src/lib/muscleTree.ts';
import {
  ALL_CATEGORY_OPTIONS,
  EQUIPMENT_OPTIONS,
  MORE_CATEGORY_OPTIONS,
  PRIMARY_CATEGORY_OPTIONS,
  getCategoryLabel,
  getEquipmentLabel,
} from '../src/data/muscles.ts';
```

Append these test suites to the end of `tests/muscleTree.test.ts`:
```ts
describe('matchesCategory and multi-category filtering', () => {
  const multiCatExercises = [
    {
      slug: 'cat-cow',
      category: 'warm-up' as const,
      secondaryCategories: ['stretch' as const, 'yoga' as const],
      primaryMuscle: 'lower-back',
      equipment: 'bodyweight' as const,
      difficulty: 'beginner' as const,
      activations: [{ muscleId: 'lower-back', role: 'primary' as const }],
    },
    {
      slug: 'kettlebell-swing',
      category: 'strength' as const,
      secondaryCategories: ['cardio' as const],
      primaryMuscle: 'glutes',
      equipment: 'kettlebells' as const,
      difficulty: 'intermediate' as const,
      activations: [{ muscleId: 'glutes', role: 'primary' as const }],
    },
    {
      slug: 'smith-squat',
      category: 'strength' as const,
      primaryMuscle: 'quads',
      equipment: 'smith-machine' as const,
      difficulty: 'beginner' as const,
      activations: [{ muscleId: 'quads', role: 'primary' as const }],
    },
  ];

  const miniTree = [
    { id: 'lower-back', views: ['back'] as const, mapLayer: 'standard' as const },
    { id: 'glutes', views: ['back'] as const, mapLayer: 'standard' as const },
    { id: 'quads', views: ['front'] as const, mapLayer: 'standard' as const },
  ];

  it('matches primary, secondaryCategories, and all without throwing on undefined secondaryCategories', () => {
    assert.equal(matchesCategory(multiCatExercises[0], 'all'), true);
    assert.equal(matchesCategory(multiCatExercises[0], 'warm-up'), true);
    assert.equal(matchesCategory(multiCatExercises[0], 'stretch'), true);
    assert.equal(matchesCategory(multiCatExercises[0], 'yoga'), true);
    assert.equal(matchesCategory(multiCatExercises[0], 'cardio'), false);
    assert.equal(matchesCategory(multiCatExercises[2], 'strength'), true);
    assert.equal(matchesCategory(multiCatExercises[2], 'stretch'), false);
  });

  it('filters getExercisesForMuscle by category and new equipment values with zero duplicates', () => {
    const asWarmUp = getExercisesForMuscle('lower-back', multiCatExercises, miniTree, {
      category: 'warm-up',
    });
    const asStretch = getExercisesForMuscle('lower-back', multiCatExercises, miniTree, {
      category: 'stretch',
    });
    assert.deepEqual(asWarmUp.primary.map((e) => e.slug), ['cat-cow']);
    assert.deepEqual(asStretch.primary.map((e) => e.slug), ['cat-cow']);

    const kbCardio = getExercisesForMuscle('glutes', multiCatExercises, miniTree, {
      category: 'cardio',
      equipment: 'kettlebells',
    });
    assert.deepEqual(kbCardio.primary.map((e) => e.slug), ['kettlebell-swing']);

    const smith = getExercisesForMuscle('quads', multiCatExercises, miniTree, {
      equipment: 'smith-machine',
    });
    assert.deepEqual(smith.primary.map((e) => e.slug), ['smith-squat']);

    const none = getExercisesForMuscle('quads', multiCatExercises, miniTree, {
      category: 'yoga',
    });
    assert.deepEqual(none.all, []);
  });
});

describe('category and equipment option metadata', () => {
  it('exposes primary pills, overflow categories, and 8 equipment filters with clean labels', () => {
    assert.deepEqual(
      PRIMARY_CATEGORY_OPTIONS.map((o) => o.id),
      ['all', 'strength', 'warm-up', 'stretch', 'cardio', 'yoga'],
    );
    assert.deepEqual(
      MORE_CATEGORY_OPTIONS.map((o) => o.id),
      ['recovery', 'pilates', 'mobility'],
    );
    assert.equal(ALL_CATEGORY_OPTIONS.length, PRIMARY_CATEGORY_OPTIONS.length + MORE_CATEGORY_OPTIONS.length);
    assert.deepEqual(
      EQUIPMENT_OPTIONS.map((o) => o.id),
      ['all', 'bodyweight', 'dumbbells', 'barbell', 'cable', 'machine', 'kettlebells', 'smith-machine', 'resistance-band'],
    );
    assert.equal(getCategoryLabel('warm-up'), 'Warm-Up');
    assert.equal(getCategoryLabel('stretch'), 'Stretches');
    assert.equal(getCategoryLabel('yoga'), 'Yoga');
    assert.equal(getEquipmentLabel('smith-machine'), 'Smith Machine');
    assert.equal(getEquipmentLabel('resistance-band'), 'Resistance Band');
    assert.equal(getEquipmentLabel('kettlebells'), 'Kettlebells');
  });
});
```

- [ ] **Step 2: Run tests to verify failure**

Run: `npm run test:tree`
Expected: FAIL (`matchesCategory` and `PRIMARY_CATEGORY_OPTIONS` not exported).

- [ ] **Step 3: Update `src/types/exercise.ts`**

Replace `ExerciseCategory`, `Equipment`, and add `TimingMode`, `HoldProfile`, `IntervalProfile`, `secondaryCategories?`, `timingMode?`, `holdProfile?`, `intervalProfile?`:
```ts
export type ExerciseCategory =
  | 'strength'
  | 'warm-up'
  | 'stretch'
  | 'cardio'
  | 'yoga'
  | 'recovery'
  | 'pilates'
  | 'mobility';

export type Equipment =
  | 'bodyweight'
  | 'dumbbells'
  | 'barbell'
  | 'cable'
  | 'machine'
  | 'kettlebells'
  | 'smith-machine'
  | 'resistance-band';

export type TimingMode = 'reps' | 'hold' | 'interval';

export interface HoldProfile {
  holdSeconds: number;
  sidesLabel?: string;
  restSeconds?: number;
  roundsLabel?: string;
}

export interface IntervalProfile {
  workSeconds: number;
  restSeconds: number;
  roundsLabel?: string;
}
```
And inside `export interface Exercise`:
```ts
  category: ExerciseCategory;
  secondaryCategories?: ExerciseCategory[];
  timingMode?: TimingMode;
  holdProfile?: HoldProfile;
  intervalProfile?: IntervalProfile;
```

- [ ] **Step 4: Update `src/lib/muscleTree.ts`**

Import `ExerciseCategory` in line 1:
```ts
import type { BodyMapLayerSpec, BodyView, Difficulty, Equipment, ExerciseCategory, MapLayer, MuscleRole } from '../types/exercise';
```
Update `MuscleExerciseLike`, `ExerciseMatchOptions`, add `matchesCategory`, and filter inside `getExercisesForMuscle`:
```ts
export interface MuscleExerciseLike {
  slug: string;
  category?: ExerciseCategory;
  secondaryCategories?: readonly ExerciseCategory[];
  primaryMuscle: string;
  equipment: Equipment;
  difficulty: Difficulty;
  activations: readonly { muscleId: string; role: MuscleRole }[];
}

export interface ExerciseMatchOptions {
  category?: 'all' | ExerciseCategory;
  equipment?: 'all' | Equipment;
  difficulty?: 'all' | Difficulty;
}

export function matchesCategory(
  exercise: Pick<MuscleExerciseLike, 'category' | 'secondaryCategories'>,
  category: 'all' | ExerciseCategory,
): boolean {
  if (category === 'all') return true;
  if (exercise.category === category) return true;
  return Boolean(exercise.secondaryCategories?.includes(category));
}
```
Inside `getExercisesForMuscle`:
```ts
  const { category = 'all', equipment = 'all', difficulty = 'all' } = options;
  const subtree = getSubtreeIds(muscleId, muscles);

  const primaryBySlug = new Map<string, TExercise>();
  const secondaryBySlug = new Map<string, TExercise>();

  for (const ex of exercises) {
    if (!matchesCategory(ex, category)) continue;
    if (equipment !== 'all' && ex.equipment !== equipment) continue;
    if (difficulty !== 'all' && ex.difficulty !== difficulty) continue;
```

- [ ] **Step 5: Update `src/data/muscles.ts`**

Update import to include `ExerciseCategory`, expand `EQUIPMENT_OPTIONS`, and add category options + label helpers:
```ts
import type { Equipment, ExerciseCategory, MuscleDefinition, MuscleId, MuscleMapLayer } from '../types/exercise';

export const PRIMARY_CATEGORY_OPTIONS: { id: 'all' | ExerciseCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'strength', label: 'Strength' },
  { id: 'warm-up', label: 'Warm-Up' },
  { id: 'stretch', label: 'Stretches' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'yoga', label: 'Yoga' },
];

export const MORE_CATEGORY_OPTIONS: { id: ExerciseCategory; label: string; hint: string }[] = [
  { id: 'recovery', label: 'Recovery', hint: 'Down-regulation & gentle restore' },
  { id: 'pilates', label: 'Pilates', hint: 'Core control & low-impact flow' },
  { id: 'mobility', label: 'Mobility', hint: 'End-range joint control drills' },
];

export const ALL_CATEGORY_OPTIONS: { id: 'all' | ExerciseCategory; label: string }[] = [
  ...PRIMARY_CATEGORY_OPTIONS,
  ...MORE_CATEGORY_OPTIONS.map(({ id, label }) => ({ id, label })),
];

export const EQUIPMENT_OPTIONS: { id: 'all' | Equipment; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bodyweight', label: 'Bodyweight' },
  { id: 'dumbbells', label: 'Dumbbells' },
  { id: 'barbell', label: 'Barbell' },
  { id: 'cable', label: 'Cable' },
  { id: 'machine', label: 'Machine' },
  { id: 'kettlebells', label: 'Kettlebells' },
  { id: 'smith-machine', label: 'Smith Machine' },
  { id: 'resistance-band', label: 'Resistance Band' },
];

const CATEGORY_LABELS: Record<ExerciseCategory, string> = {
  strength: 'Strength',
  'warm-up': 'Warm-Up',
  stretch: 'Stretches',
  cardio: 'Cardio',
  yoga: 'Yoga',
  recovery: 'Recovery',
  pilates: 'Pilates',
  mobility: 'Mobility',
};

const EQUIPMENT_LABELS: Record<Equipment, string> = {
  bodyweight: 'Bodyweight',
  dumbbells: 'Dumbbells',
  barbell: 'Barbell',
  cable: 'Cable',
  machine: 'Machine',
  kettlebells: 'Kettlebells',
  'smith-machine': 'Smith Machine',
  'resistance-band': 'Resistance Band',
};

export function getCategoryLabel(category: ExerciseCategory): string {
  return CATEGORY_LABELS[category];
}

export function getEquipmentLabel(equipment: Equipment): string {
  return EQUIPMENT_LABELS[equipment];
}
```

- [ ] **Step 6: Update `src/data/exercises.ts`**

Import `ExerciseCategory` and `matchesCategory` (without `.ts` extension, matching existing `src/data/exercises.ts` convention), add `category` to cache key and helper signatures, and export `countExercisesForCategory` / `countExercisesForEquipment`:
```ts
import type { Difficulty, Equipment, Exercise, ExerciseCategory, MuscleId } from '../types/exercise';
import { getExercisesForMuscle, matchesCategory, type MuscleExerciseMatches } from '../lib/muscleTree';
```
```ts
export function getMuscleExerciseMatches(
  muscleId: MuscleId,
  equipment: 'all' | Equipment = 'all',
  difficulty: 'all' | Difficulty = 'all',
  category: 'all' | ExerciseCategory = 'all',
): MuscleExerciseMatches<Exercise> {
  const key = `${muscleId}|${equipment}|${difficulty}|${category}`;
  const cached = MATCHES_CACHE.get(key);
  if (cached) return cached;

  const raw = getExercisesForMuscle(muscleId, EXERCISES, MUSCLES, {
    category,
    equipment,
    difficulty,
  });
  const matches: MuscleExerciseMatches<Exercise> = Object.freeze({
    primary: Object.freeze(raw.primary),
    secondary: Object.freeze(raw.secondary),
    all: Object.freeze(raw.all),
  });
  MATCHES_CACHE.set(key, matches);
  return matches;
}

export function countExercisesForMuscle(
  muscleId: MuscleId | 'all',
  equipment: 'all' | Equipment,
  category: 'all' | ExerciseCategory = 'all',
): number {
  if (muscleId === 'all') {
    return EXERCISES.filter(
      (ex) => matchesCategory(ex, category) && (equipment === 'all' || ex.equipment === equipment),
    ).length;
  }
  return getMuscleExerciseMatches(muscleId, equipment, 'all', category).primary.length;
}

export function countSecondaryExercisesForMuscle(
  muscleId: MuscleId,
  equipment: 'all' | Equipment = 'all',
  category: 'all' | ExerciseCategory = 'all',
): number {
  return getMuscleExerciseMatches(muscleId, equipment, 'all', category).secondary.length;
}

export function countExercisesForCategory(
  category: 'all' | ExerciseCategory,
  equipment: 'all' | Equipment = 'all',
): number {
  return countExercisesForMuscle('all', equipment, category);
}

export function countExercisesForEquipment(
  equipment: 'all' | Equipment,
  category: 'all' | ExerciseCategory = 'all',
): number {
  return countExercisesForMuscle('all', equipment, category);
}
```

- [ ] **Step 7: Run tests and typecheck**

Run: `npm run test:tree && npm run typecheck`
Expected: `test:tree` passes all existing + new suites; `typecheck` exits 0.

- [ ] **Step 8: Commit**

```bash
git add src/types/exercise.ts src/lib/muscleTree.ts src/data/muscles.ts src/data/exercises.ts tests/muscleTree.test.ts
git commit -m "feat(schema): add multi-category tags, expanded equipment, and timing types"
```

---

### Task 2: Extend Data Validator (`scripts/validate-data.mjs`)

**Files:**
- Modify: `scripts/validate-data.mjs`

- [ ] **Step 1: Add category, equipment, and timing validation checks**

In `scripts/validate-data.mjs`, import option arrays from `../src/data/muscles.ts`:
```js
import { ALL_CATEGORY_OPTIONS, EQUIPMENT_OPTIONS, MUSCLES } from '../src/data/muscles.ts';
```
Near `const validRoles = new Set(...)`:
```js
const validCategories = new Set(ALL_CATEGORY_OPTIONS.filter((o) => o.id !== 'all').map((o) => o.id));
const validEquipment = new Set(EQUIPMENT_OPTIONS.filter((o) => o.id !== 'all').map((o) => o.id));
const validTimingModes = new Set(['reps', 'hold', 'interval']);
```
Inside the per-exercise validation loop (right after `primaryMuscle` validity):
```js
  // category & secondaryCategories validity
  if (!validCategories.has(ex.category)) {
    failures.push(`Exercise "${slug}" (${file}) has invalid category: "${String(ex.category)}"`);
  }
  if (ex.secondaryCategories !== undefined) {
    if (!Array.isArray(ex.secondaryCategories)) {
      failures.push(`Exercise "${slug}" (${file}) secondaryCategories must be an array`);
    } else {
      const seenSec = new Set();
      for (const sec of ex.secondaryCategories) {
        if (!validCategories.has(sec)) {
          failures.push(`Exercise "${slug}" (${file}) has invalid secondaryCategory: "${String(sec)}"`);
        } else if (sec === ex.category) {
          failures.push(`Exercise "${slug}" (${file}) duplicates primary category "${sec}" in secondaryCategories`);
        } else if (seenSec.has(sec)) {
          failures.push(`Exercise "${slug}" (${file}) has duplicate secondaryCategory "${sec}"`);
        } else {
          seenSec.add(sec);
        }
      }
    }
  }

  // equipment validity
  if (!validEquipment.has(ex.equipment)) {
    failures.push(`Exercise "${slug}" (${file}) has invalid equipment: "${String(ex.equipment)}"`);
  }

  // timingMode / holdProfile / intervalProfile validity
  if (ex.timingMode !== undefined && !validTimingModes.has(ex.timingMode)) {
    failures.push(`Exercise "${slug}" (${file}) has invalid timingMode: "${String(ex.timingMode)}"`);
  }
  if (ex.timingMode === 'hold') {
    if (!ex.holdProfile || !Number.isInteger(ex.holdProfile.holdSeconds) || ex.holdProfile.holdSeconds <= 0) {
      failures.push(`Exercise "${slug}" (${file}) timingMode="hold" requires holdProfile.holdSeconds > 0`);
    }
  }
  if (ex.timingMode === 'interval') {
    if (
      !ex.intervalProfile ||
      !Number.isInteger(ex.intervalProfile.workSeconds) ||
      ex.intervalProfile.workSeconds <= 0 ||
      !Number.isInteger(ex.intervalProfile.restSeconds) ||
      ex.intervalProfile.restSeconds < 0
    ) {
      failures.push(`Exercise "${slug}" (${file}) timingMode="interval" requires valid intervalProfile workSeconds/restSeconds`);
    }
  }
```

- [ ] **Step 2: Run schema validator**

Run: `npm run test:schema`
Expected: `Schema validation PASSED (40 exercises across 6 modules, 51 muscles, ... 34 ready plates = 1190 KB, 6 queued pending).`

- [ ] **Step 3: Commit**

```bash
git add scripts/validate-data.mjs
git commit -m "chore(validate): verify categories, equipment, and timing profiles"
```

---

### Task 3: Reusable `CategoryFilterBar`, `TempoTimeline` Modes & `ExerciseCard` Labels

**Files:**
- Create: `src/components/exercise/CategoryFilterBar.tsx`
- Modify: `src/components/exercise/TempoTimeline.tsx`
- Modify: `src/components/exercise/ExerciseCard.tsx`

- [ ] **Step 1: Create `src/components/exercise/CategoryFilterBar.tsx`**

```tsx
import { useEffect, useRef, useState } from 'react';
import { MORE_CATEGORY_OPTIONS, PRIMARY_CATEGORY_OPTIONS } from '../../data/muscles';
import type { ExerciseCategory } from '../../types/exercise';

interface CategoryFilterBarProps {
  value: 'all' | ExerciseCategory;
  onChange: (next: 'all' | ExerciseCategory) => void;
  getCount?: (category: 'all' | ExerciseCategory) => number;
  compact?: boolean;
}

export function CategoryFilterBar({
  value,
  onChange,
  getCount,
  compact = false,
}: CategoryFilterBarProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const moreActive = MORE_CATEGORY_OPTIONS.some((opt) => opt.id === value);
  const activeMoreOption = MORE_CATEGORY_OPTIONS.find((opt) => opt.id === value);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [moreOpen]);

  const pillPadding = compact ? 'px-2 py-0.5 text-[11px] sm:text-xs' : 'px-2.5 py-1 text-xs';

  return (
    <div ref={containerRef} className="relative inline-flex items-center gap-1.5 flex-wrap">
      {PRIMARY_CATEGORY_OPTIONS.map((opt) => {
        const active = value === opt.id;
        const count = getCount ? getCount(opt.id) : undefined;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => {
              onChange(opt.id);
              setMoreOpen(false);
            }}
            className={`inline-flex items-center gap-1 ${pillPadding} rounded-full border font-medium whitespace-nowrap cursor-pointer transition ${
              active
                ? 'bg-ink border-ink text-ink-inverse'
                : count === 0
                  ? 'bg-surface border-dashed border-line-strong text-ink-muted opacity-55 hover:opacity-90'
                  : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            <span>{opt.label}</span>
            {typeof count === 'number' && (
              <span className="font-mono text-[10px] opacity-75">({count})</span>
            )}
          </button>
        );
      })}

      <div className="relative">
        <button
          type="button"
          aria-expanded={moreOpen}
          aria-haspopup="menu"
          aria-label={activeMoreOption ? `More categories (${activeMoreOption.label} selected)` : 'More categories'}
          onClick={() => setMoreOpen((open) => !open)}
          className={`inline-flex items-center gap-1 ${pillPadding} rounded-full border font-medium whitespace-nowrap cursor-pointer transition ${
            moreActive
              ? 'bg-ink border-ink text-ink-inverse'
              : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
          }`}
        >
          <span>{activeMoreOption ? activeMoreOption.label : '⋯'}</span>
          {activeMoreOption && typeof getCount?.(activeMoreOption.id) === 'number' && (
            <span className="font-mono text-[10px] opacity-75">({getCount(activeMoreOption.id)})</span>
          )}
        </button>

        {moreOpen && (
          <div
            role="menu"
            aria-label="Additional categories"
            className="absolute right-0 sm:left-0 mt-1.5 w-[220px] rounded-[10px] border border-line-strong bg-surface shadow-lg p-1.5 z-30"
          >
            <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
              More categories
            </div>
            {MORE_CATEGORY_OPTIONS.map((opt) => {
              const active = value === opt.id;
              const count = getCount ? getCount(opt.id) : undefined;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    onChange(opt.id);
                    setMoreOpen(false);
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-md border flex items-start justify-between gap-2 cursor-pointer transition ${
                    active
                      ? 'bg-surface-muted border-ink text-ink'
                      : 'border-transparent hover:bg-surface-muted text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>
                    <span className="block text-xs font-semibold text-ink">{opt.label}</span>
                    <span className="block text-[10.5px] text-ink-subtle leading-snug">{opt.hint}</span>
                  </span>
                  {typeof count === 'number' && (
                    <span className="font-mono text-[10px] text-ink-subtle shrink-0 pt-0.5">
                      ({count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Upgrade `src/components/exercise/TempoTimeline.tsx`**

```tsx
import type { Exercise } from '../../types/exercise';

interface TempoTimelineProps {
  tempo: Exercise['tempo'];
  breathing: string;
  timingMode?: Exercise['timingMode'];
  holdProfile?: Exercise['holdProfile'];
  intervalProfile?: Exercise['intervalProfile'];
}

export function TempoTimeline({
  tempo,
  breathing,
  timingMode = 'reps',
  holdProfile,
  intervalProfile,
}: TempoTimelineProps) {
  if (timingMode === 'hold' && holdProfile) {
    const restSec = holdProfile.restSeconds ?? 0;
    const total = Math.max(1, holdProfile.holdSeconds + restSec);
    return (
      <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Hold &amp; Breathing
          </h2>
          <span className="font-mono text-[11px] font-bold text-ink tabular-nums">
            {holdProfile.holdSeconds}s hold{holdProfile.sidesLabel ? ` • ${holdProfile.sidesLabel}` : ''}
          </span>
        </div>

        <div
          className="flex w-full border-[1.5px] border-ink rounded-md overflow-hidden min-h-[56px] mb-3"
          role="img"
          aria-label={`Hold for ${holdProfile.holdSeconds} seconds${restSec > 0 ? `, rest ${restSec} seconds` : ''}`}
        >
          <div
            className={`bg-teal-100 dark:bg-teal-950/70 flex flex-col items-center justify-center px-2 py-2 min-w-[72px] ${
              restSec > 0 ? 'border-r border-ink' : ''
            }`}
            style={{ flexGrow: Math.max(1, (holdProfile.holdSeconds / total) * 10) }}
          >
            <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
              {holdProfile.holdSeconds}s
            </span>
            <span className="font-mono text-[10px] text-ink-muted mt-0.5">
              Hold{holdProfile.roundsLabel ? ` (${holdProfile.roundsLabel})` : ''}
            </span>
          </div>
          {restSec > 0 && (
            <div
              className="bg-surface-muted flex flex-col items-center justify-center px-2 py-2 min-w-[64px]"
              style={{ flexGrow: Math.max(1, (restSec / total) * 10) }}
            >
              <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
                {restSec}s
              </span>
              <span className="font-mono text-[10px] text-ink-muted mt-0.5">Rest</span>
            </div>
          )}
        </div>

        <div className="px-3 py-2 bg-surface-muted border border-dashed border-line-strong rounded-md text-[13px] text-ink-muted">
          <strong className="text-ink">Breathing Cue:</strong> {breathing}
        </div>
      </section>
    );
  }

  if (timingMode === 'interval' && intervalProfile) {
    const total = Math.max(1, intervalProfile.workSeconds + intervalProfile.restSeconds);
    return (
      <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Interval &amp; Breathing
          </h2>
          <span className="font-mono text-[11px] font-bold text-ink tabular-nums">
            {intervalProfile.workSeconds}s / {intervalProfile.restSeconds}s
            {intervalProfile.roundsLabel ? ` • ${intervalProfile.roundsLabel}` : ''}
          </span>
        </div>

        <div
          className="flex w-full border-[1.5px] border-ink rounded-md overflow-hidden min-h-[56px] mb-3"
          role="img"
          aria-label={`Work ${intervalProfile.workSeconds} seconds, rest ${intervalProfile.restSeconds} seconds`}
        >
          <div
            className="bg-emerald-100 dark:bg-emerald-950/70 flex flex-col items-center justify-center px-2 py-2 min-w-[72px] border-r border-ink"
            style={{ flexGrow: Math.max(1, (intervalProfile.workSeconds / total) * 10) }}
          >
            <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
              {intervalProfile.workSeconds}s
            </span>
            <span className="font-mono text-[10px] text-ink-muted mt-0.5">Work</span>
          </div>
          <div
            className="bg-surface-muted flex flex-col items-center justify-center px-2 py-2 min-w-[64px]"
            style={{ flexGrow: Math.max(1, (intervalProfile.restSeconds / total) * 10) }}
          >
            <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
              {intervalProfile.restSeconds}s
            </span>
            <span className="font-mono text-[10px] text-ink-muted mt-0.5">Rest</span>
          </div>
        </div>

        <div className="px-3 py-2 bg-surface-muted border border-dashed border-line-strong rounded-md text-[13px] text-ink-muted">
          <strong className="text-ink">Breathing Cue:</strong> {breathing}
        </div>
      </section>
    );
  }

  const total = Math.max(1, tempo.eccentric + tempo.bottomPause + tempo.concentric + tempo.topPause);
  const segments = [
    { key: 'ecc', sec: tempo.eccentric, label: 'Down', bg: 'bg-sky-100 dark:bg-sky-950/70' },
    { key: 'bp', sec: tempo.bottomPause, label: 'Pause', bg: 'bg-amber-100 dark:bg-amber-950/70' },
    { key: 'con', sec: tempo.concentric, label: 'Up', bg: 'bg-emerald-100 dark:bg-emerald-950/70' },
    { key: 'tp', sec: tempo.topPause, label: 'Top', bg: 'bg-surface-muted' },
  ];

  return (
    <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
          Tempo &amp; Breathing
        </h2>
        <span className="font-mono text-[11px] font-bold text-ink tabular-nums">
          {tempo.eccentric}–{tempo.bottomPause}–{tempo.concentric}–{tempo.topPause}
        </span>
      </div>

      <div
        className="flex w-full border-[1.5px] border-ink rounded-md overflow-hidden min-h-[56px] mb-3"
        role="img"
        aria-label={`Tempo ${tempo.eccentric} seconds down, ${tempo.bottomPause} seconds pause, ${tempo.concentric} seconds up, ${tempo.topPause} seconds top`}
      >
        {segments.map((seg, idx) => (
          <div
            key={seg.key}
            className={`${seg.bg} flex flex-col items-center justify-center px-1.5 py-2 min-w-[54px] ${
              idx < segments.length - 1 ? 'border-r border-ink' : ''
            }`}
            style={{ flexGrow: Math.max(1, (seg.sec / total) * 10) }}
          >
            <span className="font-mono text-[15px] font-bold leading-none tabular-nums text-ink">
              {seg.sec}s
            </span>
            <span className="font-mono text-[10px] text-ink-muted mt-0.5">{seg.label}</span>
          </div>
        ))}
      </div>

      <div className="px-3 py-2 bg-surface-muted border border-dashed border-line-strong rounded-md text-[13px] text-ink-muted">
        <strong className="text-ink">Breathing Cue:</strong> {breathing}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Update `src/components/exercise/ExerciseCard.tsx`**

Import `getCategoryLabel` and `getEquipmentLabel` from `../../data/muscles`:
```tsx
import { MUSCLE_MAP, getCategoryLabel, getEquipmentLabel } from '../../data/muscles';
```
Replace the category badge and equipment badge inside `ExerciseCard`:
```tsx
        <span className="absolute top-2 left-2 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-700 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-500/70 uppercase">
          {getCategoryLabel(exercise.category)}
          {exercise.secondaryCategories?.length ? ` +${exercise.secondaryCategories.length}` : ''}
        </span>
```
```tsx
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded border border-line-strong bg-surface-muted text-ink">
            {getEquipmentLabel(exercise.equipment)}
          </span>
```

- [ ] **Step 4: Typecheck**

Run: `npm run typecheck`
Expected: exit 0.

- [ ] **Step 5: Commit**

```bash
git add src/components/exercise/CategoryFilterBar.tsx src/components/exercise/TempoTimeline.tsx src/components/exercise/ExerciseCard.tsx
git commit -m "feat(ui): add CategoryFilterBar, hold/interval TempoTimeline, and clean labels"
```

---

### Task 4: Wire Category & Equipment Filters into `BodyMapSvg` and `HomePage`

**Files:**
- Modify: `src/components/body-map/BodyMapSvg.tsx`
- Modify: `src/pages/HomePage.tsx`

- [ ] **Step 1: Update `src/components/body-map/BodyMapSvg.tsx`**

Import `ExerciseCategory` and `getCategoryLabel`, `getEquipmentLabel`:
```tsx
import { MUSCLE_MAP, getCategoryLabel, getEquipmentLabel } from '../../data/muscles';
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
```
Add `categoryFilter?: 'all' | ExerciseCategory;` to `BodyMapSvgProps` (default `'all'`), update `formatRegionStatus`, `matchCountsByMuscle`, and `isDimmed`:
```tsx
function formatRegionStatus(
  primaryCount: number,
  secondaryCount: number,
  equipmentFilter: 'all' | Equipment,
  categoryFilter: 'all' | ExerciseCategory,
): string {
  const filterParts: string[] = [];
  if (equipmentFilter !== 'all') filterParts.push(getEquipmentLabel(equipmentFilter).toLowerCase());
  if (categoryFilter !== 'all') filterParts.push(getCategoryLabel(categoryFilter).toLowerCase());
  const prefix = filterParts.length > 0 ? `${filterParts.join(' ')} ` : '';

  if (filterParts.length === 0) {
    if (primaryCount > 0) return `${primaryCount} guide${primaryCount === 1 ? '' : 's'}`;
    if (secondaryCount > 0) return `${secondaryCount} secondary/stabilizer match${secondaryCount === 1 ? '' : 'es'}`;
    return '0 guides yet — planned next';
  }
  if (primaryCount > 0) return `${primaryCount} ${prefix}guide${primaryCount === 1 ? '' : 's'}`;
  if (secondaryCount > 0) {
    return `0 primary, ${secondaryCount} secondary/stabilizer ${prefix}match${secondaryCount === 1 ? '' : 'es'}`;
  }
  return `0 ${prefix}guides`;
}
```
Inside `BodyMapSvg`:
- Pass `categoryFilter` to `getMuscleExerciseMatches(region.muscleId, equipmentFilter, 'all', categoryFilter)`.
- Include `categoryFilter` in `useMemo` deps.
- Define `const hasActiveFilter = equipmentFilter !== 'all' || categoryFilter !== 'all';` and replace `equipmentFilter !== 'all'` / `equipmentFilter === 'all'` with `hasActiveFilter` / `!hasActiveFilter`.

- [ ] **Step 2: Update `src/pages/HomePage.tsx`**

- Add `const [category, setCategory] = useState<'all' | ExerciseCategory>('all');` and `const [filtersOpen, setFiltersOpen] = useState(false);`.
- Count `activeFilterCount = (category !== 'all' ? 1 : 0) + (equipment !== 'all' ? 1 : 0)`.
- Compute `totalShown = countExercisesForMuscle('all', equipment, category)`.
- Pass `categoryFilter={category}` to `<BodyMapSvg />` and `category` to `getMuscleExerciseMatches(previewMuscle.id, equipment, 'all', category)` and Quick Jump counts.
- Forward `cat`, `eq`, and `layer` query params inside `openMuscle`.
- **Desktop (`>= 640px`) toolbar:**
  - Row 1: `[Front | Back]`, `[Basic | Intermediate | Advanced]`, `[?]` (ultra-clean, zero clutter).
  - Row 2 (`hidden sm:flex`): `<CategoryFilterBar compact value={category} onChange={setCategory} getCount={(c) => countExercisesForCategory(c, equipment)} />` + vertical divider + `<select>` or compact equipment chip popover button (`Equipment: {label} ▾` opening a clean 8-gear popover grid showing live counts + `(0)` dashed chips!).
- **Mobile (`< 640px`) toolbar:**
  - Row 1 stays `[Front | Back]`, `[Basic | Intermediate | Advanced]`, **`Filters` button** (badge shows `activeFilterCount` when `> 0`), and `[?]`.
  - Clicking `Filters` toggles a compact inline panel right above the map containing `CategoryFilterBar` + all 8 `EQUIPMENT_OPTIONS` pills + `Clear filters`, so the diagram fills almost the entire `375px` viewport when browsing!
- Update left floating status badge on desktop (`lg:flex`) to show active category + gear summary.
- Update bottom dock empty/zero status label to mention active `category` and/or `equipment` accurately using `getCategoryLabel()` and `getEquipmentLabel()`.

- [ ] **Step 3: Typecheck & build**

Run: `npm run typecheck && npm run build`
Expected: both exit 0.

- [ ] **Step 4: Commit**

```bash
git add src/components/body-map/BodyMapSvg.tsx src/pages/HomePage.tsx
git commit -m "feat(home): add compact Category + 8-equipment filters with mobile popover"
```

---

### Task 5: Wire URL-Synced Filters into `ExercisesDirectoryPage`, `MuscleDetailPage`, `ExerciseDetailPage` & `SearchModal`

**Files:**
- Modify: `src/pages/ExercisesDirectoryPage.tsx`
- Modify: `src/pages/MuscleDetailPage.tsx`
- Modify: `src/pages/ExerciseDetailPage.tsx`
- Modify: `src/components/layout/SearchModal.tsx`

- [ ] **Step 1: Update `src/pages/ExercisesDirectoryPage.tsx`**

- Sync `cat`, `eq`, and `diff` via `useSearchParams` (validate each against `ALL_CATEGORY_OPTIONS`, `EQUIPMENT_OPTIONS`, and `['all', 'beginner', 'intermediate', 'advanced']`; default `'all'`).
- Render `CategoryFilterBar` row (`getCount={(c) => countExercisesForCategory(c, equipmentFilter)}`) above Equipment (`EQUIPMENT_OPTIONS` with `(count)` for active category — dimmed dashed when `0`, still clickable!) and Difficulty rows.
- Filter `EXERCISES` using `matchesCategory(ex, categoryFilter)` + equipment + difficulty (or `getMuscleExerciseMatches(muscleFilter, equipmentFilter, difficultyFilter, categoryFilter).primary`).
- Show honest empty state when `filtered.length === 0`: `"0 guides yet for this filter combination — planned next"` with `Clear All Filters`.
- Update header equipment summary dynamically via `EQUIPMENT_OPTIONS.filter((o) => o.id !== 'all')` (omit zero-count entries only from the compact subtitle line, or show all 8 with counts — show non-zero + `"more coming"` so subtitle stays tidy).

- [ ] **Step 2: Update `src/pages/MuscleDetailPage.tsx`**

- Read/write `cat` alongside `eq` and `diff` in `searchParams` (and preserve `cat`, `eq`, `layer` in `mapHref` and ancestor/child breadcrumb links).
- Add a **Category** row rendering `<CategoryFilterBar value={categoryFilter} onChange={setCategoryFilter} getCount={...} />` above Equipment and Difficulty.
- Pass `categoryFilter` to `getMuscleExerciseMatches(muscle.id, equipmentFilter, difficultyFilter, categoryFilter)`.
- Update zero-match empty state copy cleanly so `0`-guide category/equipment combinations read *"0 guides yet for this filter — planned next"* with `Clear Filters` + `View Live Guides →`.

- [ ] **Step 3: Update `src/pages/ExerciseDetailPage.tsx`**

- Display primary category badge using `getCategoryLabel(exercise.category)` plus subtle secondary category badges for `exercise.secondaryCategories?.map(...)` (each linking to `/exercises?cat=${cat}`).
- Display equipment using `getEquipmentLabel(exercise.equipment)` (removing raw CSS `capitalize` bug on hyphenated IDs!).
- Pass `timingMode={exercise.timingMode}`, `holdProfile={exercise.holdProfile}`, and `intervalProfile={exercise.intervalProfile}` to `<TempoTimeline />`.
- Use `getEquipmentLabel(r.equipment)` in `More Live Exercises` pills.

- [ ] **Step 4: Update `src/components/layout/SearchModal.tsx`**

- Match queries against:
  - `ex.category`, `getCategoryLabel(ex.category).toLowerCase()`
  - `ex.secondaryCategories?.some((c) => c.includes(q) || getCategoryLabel(c).toLowerCase().includes(q))`
  - `ex.equipment`, `getEquipmentLabel(ex.equipment).toLowerCase()`
- Show `getEquipmentLabel(ex.equipment)` in the result `meta` string (and category label when `ex.category !== 'strength'`).

- [ ] **Step 5: Run full automated checks**

Run: `npm run test:schema && npm run test:tree && npm run typecheck && npm run build`
Expected:
- `test:schema`: `PASSED (40 exercises ..., 34 ready plates = 1190 KB, 6 queued pending)`
- `test:tree`: all suites pass (0 failed)
- `typecheck`: exit 0
- `build`: exit 0

- [ ] **Step 6: Live browser spot-check (Light + Dark mode, Desktop + 375px Mobile)**

Start `vite preview --port 4184`, inspect:
- Home `/` desktop: row 1 + compact row 2 (`All | Strength | Warm-Up | Stretches | Cardio | Yoga | ⋯` + `Equipment` popover showing all 8 gear options with `(0)` dashed chips for Kettlebells / Smith Machine / Resistance Band).
- Click `Warm-Up`, `⋯ → Recovery`, and `Kettlebells`: confirm body map dims gracefully, bottom dock reports honest `0` status, no console errors.
- Home `/` at `375px`: `Filters` button toggles inline drawer cleanly; body map height stays maximized when collapsed.
- `/exercises?cat=stretch&eq=kettlebells`: confirm URL sync, empty state + `Clear All Filters`, reload preserves URL state.
- Confirm dark mode contrast on `⋯` popover, dashed `(0)` chips, and `Filters` drawer.
- Kill preview server cleanly when done.

- [ ] **Step 7: Commit**

```bash
git add src/pages/ExercisesDirectoryPage.tsx src/pages/MuscleDetailPage.tsx src/pages/ExerciseDetailPage.tsx src/components/layout/SearchModal.tsx
git commit -m "feat(pages): sync category and equipment filters across directory, muscle, detail, and search"
```
