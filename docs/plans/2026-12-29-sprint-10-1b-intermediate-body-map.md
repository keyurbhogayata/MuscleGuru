# Sprint 10.1-B — `Intermediate` Body Map, Level Selector & `Also Trains` Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `subagent-driven-development` (recommended) or `executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the interactive **`Intermediate` (`intermediate`)** body map (26 clickable muscles sharing `viewBox="0 0 340 600"`), add the **`Basic | Intermediate | Advanced`** level selector (`localStorage` + `?layer=` sync, lazy-loaded SVG layer), remap all 24 v1 exercises' `activations[]` to accurate `intermediate` leaf IDs with zero double-counting, and add **`Primary Exercises` vs. `Also Trains (Secondary / Stabilizer)`** plus ancestor breadcrumbs on `/muscles/:muscleId`.

**Architecture:** Extract shared silhouette constants into `src/data/body-map/shared.ts` (readonly, zero cross-layer imports). Split muscle definitions into `src/data/muscles/standard.ts` (12) and `src/data/muscles/intermediate.ts` (21 new sub-muscles + 5 reused `standard` nodes = 26 active on `intermediate`), aggregated via `src/data/muscles.ts` so existing imports stay intact. Extend `muscleTree.ts` with `layers` membership, memoized exercise matching, and `resolveRoleMapForLayer` so mini-maps at any level highlight properly. Lazy-load `src/data/body-map/intermediate.ts` via dynamic `import()` inside `useBodyMapLayer`.

**Tech Stack:** React 19, Vite 7, Tailwind CSS v4, TypeScript 5.9 (`strict`), React Router 7, Node `>=22.18.0` (`node --test` + `scripts/validate-data.mjs`). Zero new npm dependencies.

---

## Scope Check

- **In scope (Sprint 10.1-B):**
  1. Shared readonly silhouette module (`src/data/body-map/shared.ts`) + narrow `detailLines` / `BodyMapLayerSpec.layer` types + `layers?: readonly MapLayer[]` on `MuscleDefinition`.
  2. `IntermediateMuscleId` union (21 new sub-muscles) + `src/data/muscles/standard.ts` + `src/data/muscles/intermediate.ts` + `src/data/muscles.ts` aggregator.
  3. Tree & validator upgrades: `muscleAppearsOnLayer`, `resolveRoleMapForLayer` (mini-map roll-up), `getExercisesForMuscle` memo cache in `src/data/exercises.ts`, `validate-data.mjs` multi-layer `BODY_MAP_LAYERS` + `*_EXERCISES` filter + duplicate-`muscleId` check + subtree-aware `primaryMuscle` parity check.
  4. Declarative `src/data/body-map/intermediate.ts` (26 clickable muscles across Front + Back, `traps` on both Front & Back, `tibialis-anterior` on Front shin, `gastrocnemius` / `soleus` on Back).
  5. `useMapLayer` (`localStorage` key `muscleguru_map_layer` + `?layer=` URL sync) and `useBodyMapLayer` (dynamic `import()` loader with `STANDARD_BODY_MAP` fallback).
  6. **`Basic | Intermediate | Advanced`** selector pill bar on `HomePage` (`Advanced` cleanly disabled until Sprint 10.1-C), secondary-only hatched tint styling in `src/index.css` + `BodyMapSvg.tsx`, and honest dock/tooltip counts showing secondary/stabilizer matches when `primary === 0`.
  7. Complete leaf-level `activations[]` remapping across all 24 existing exercises (`chest`, `back`, `shoulders`, `arms`, `core`, `legs`).
  8. `MuscleDetailPage.tsx`: ancestor breadcrumbs (`Home / Upper Back & Lats / Traps`), **`Primary Exercises`** vs. **`Also Trains (Secondary / Stabilizer)`** sections, sub-muscle links, and mini-map highlighting via `resolveRoleMapForLayer`. Migrate `ExercisesDirectoryPage.tsx` to `getMuscleExerciseMatches` and remove remaining stale strings (`SearchModal.tsx:43`, `MuscleDetailPage.tsx:148-153`, `exercise.ts:73`).
  9. Full test suite, build, and browser QA across desktop `1280×800` and mobile `375×812`.
- **Explicitly out of scope (Sprint 10.1-C / Section 10.2 / Section 11):**
  - `Advanced` (`detailed`) map (~38 muscles), `Full | Upper | Core | Legs` zoom pills, and Wave 2 exercise additions (+16 exercises).
  - `Joints` overlay (Section 10.2) and Light/Dark toggle / Clean Vector shape tweaks / `lying-leg-curl.webp` (Section 11).

## Confirmed Design Decisions Applied
- **UI labels:** `Basic | Intermediate | Advanced` (with `aria-label="Map detail level"` / tooltip distinguishing from exercise difficulty).
- **Secondary-only sub-muscles:** Remain clickable with a subtle hatched/muted tint and show matching exercises under **`Also Trains (Secondary / Stabilizer)`**.
- **Anatomical accuracy:** `traps` sits on **both Front and Back**; front lower leg becomes **`tibialis-anterior`** on `Intermediate` while **`gastrocnemius`** and **`soleus`** sit on Back.
- **Home screen cleanliness:** Still zero intro text/headlines above the muscle map.

## File Structure

| Action | File | Responsibility |
| --- | --- | --- |
| Modify | `src/types/exercise.ts` | Add `IntermediateMuscleId`, widen `MuscleId`, add `layers?: readonly MapLayer[]`, add `SvgStrokeStyle` / `SvgDetailLineSpec`, narrow `BodyMapLayerSpec.layer` to `Exclude<MapLayer, 'joints'>`, add `readonly` arrays, add `MuscleRegionStatus`. |
| Create | `src/data/body-map/shared.ts` | Export `BODY_MAP_VIEWBOX`, `TORSO_SILHOUETTE`, `SHARED_BASE_SILHOUETTE`, `FRONT_PELVIS_SILHOUETTE` as `readonly` shared geometry. |
| Modify | `src/data/body-map/standard.ts` | Import shared silhouettes from `./shared` (zero visual change). |
| Create | `src/data/muscles/standard.ts` | The 12 `Basic` `MuscleDefinition` entries (adding `layers` for the 5 reused verbatim on `intermediate`). |
| Create | `src/data/muscles/intermediate.ts` | The 21 new `Intermediate` `MuscleDefinition` entries with `parentMuscleId` and accurate `views`. |
| Modify | `src/data/muscles.ts` | Re-export `STANDARD_MUSCLES`, `INTERMEDIATE_MUSCLES`, combined `MUSCLES` (33 total), `MUSCLE_MAP`, `EQUIPMENT_OPTIONS`, and `MAP_LAYER_OPTIONS`. |
| Modify | `src/lib/muscleTree.ts` | Add `muscleAppearsOnLayer`, `resolveRoleMapForLayer`, update `validateBodyMapLayer` to respect `layers`, and guard `validateBodyMapLayer` on duplicate IDs + non-empty `path.d`. |
| Create | `src/data/body-map/intermediate.ts` | Declarative `INTERMEDIATE_BODY_MAP` with 26 clickable muscles sharing `viewBox="0 0 340 600"`. |
| Create | `src/hooks/useMapLayer.ts` | `useMapLayer` (`localStorage` + `?layer=`) and `useBodyMapLayer` (dynamic `import()` loader with fallback). |
| Modify | `src/index.css` | Add hatched `.muscle-region.is-secondary-only` style, `.muscle-region.is-empty-layer` dashed style, and `prefers-reduced-motion`-safe layer cross-fade. |
| Modify | `src/components/body-map/BodyMapSvg.tsx` | Support `secondary-only` & `empty` visual states, `roleMap` via `resolveRoleMapForLayer`, `hasRoleMap` memo dep, optional `isTransitioning`. |
| Modify | `src/data/exercises.ts` | Add static module-level cache for `getMuscleExerciseMatches` and clarify stabilizer inclusion in helper JSDoc. |
| Modify | `src/data/exercises/{chest,back,shoulders,arms,core,legs}.ts` | Remap all 24 exercises' `activations[].muscleId` to accurate `intermediate` leaf IDs (keep `primaryMuscle` at `Basic` or leaf — see Task 7 table!). |
| Modify | `src/pages/HomePage.tsx` | Add `Basic | Intermediate | Advanced` selector beside `[Front | Back]`, wire `useMapLayer` / `useBodyMapLayer`, show honest secondary-only counts in dock/tooltip, filter quick-jump list by active layer. |
| Modify | `src/pages/MuscleDetailPage.tsx` | Add ancestor breadcrumbs, child sub-muscle chips, `Primary Exercises` + `Also Trains (Secondary / Stabilizer)` sections, `resolveRoleMapForLayer` mini-map, remove stale `"queued for v1 batches"` copy. |
| Modify | `src/pages/ExercisesDirectoryPage.tsx` | Migrate muscle filtering to `getMuscleExerciseMatches` (rolls up sub-muscles) and show `Basic` group chips cleanly. |
| Modify | `src/pages/ExerciseDetailPage.tsx` | Render ancestor breadcrumb chain + `resolveRoleMapForLayer` on mini-maps so leaf activations always light up on the `Basic` mini-map. |
| Modify | `src/components/layout/SearchModal.tsx` | Search all 33 muscles showing parent hint for sub-muscles and remove stale `'Next batch'` string. |
| Modify | `scripts/validate-data.mjs` | Validate `BODY_MAP_LAYERS = [STANDARD_BODY_MAP, INTERMEDIATE_BODY_MAP]`, filter `*_EXERCISES`, reject duplicate `muscleId` per exercise, and check `getSubtreeIds(ex.primaryMuscle, MUSCLES)`. |
| Modify | `tests/muscleTree.test.ts` | Add tests for `layers` membership, `resolveRoleMapForLayer`, `INTERMEDIATE_BODY_MAP` (26 muscles, `traps` Front+Back, `tibialis-anterior` Front), and `STANDARD_BODY_MAP.layer === 'standard'`. |

---

### Task 1: Narrow SVG Types & Define `IntermediateMuscleId`

**Files:**
- Modify: `src/types/exercise.ts`

- [ ] **Step 1: Add `IntermediateMuscleId`, widen `MuscleId`, and tighten SVG spec types**

In `src/types/exercise.ts`:
- Add `IntermediateMuscleId` (21 new nodes — `lower-back`, `biceps`, `triceps`, `quads`, and `hamstrings` are reused verbatim from `StandardMuscleId` on the `intermediate` map so there are zero redundant wrapper IDs):

```ts
export type IntermediateMuscleId =
  | 'upper-chest'
  | 'mid-lower-chest'
  | 'traps'
  | 'lats'
  | 'rhomboids-mid-back'
  | 'anterior-deltoid'
  | 'lateral-deltoid'
  | 'posterior-deltoid'
  | 'brachialis'
  | 'wrist-flexors'
  | 'wrist-extensors'
  | 'abs'
  | 'obliques'
  | 'gluteus-maximus'
  | 'gluteus-medius'
  | 'hip-flexors'
  | 'adductors'
  | 'abductors'
  | 'gastrocnemius'
  | 'soleus'
  | 'tibialis-anterior';

export type MuscleId = StandardMuscleId | IntermediateMuscleId;
export type MuscleMapLayer = Exclude<MapLayer, 'joints'>;
```

- Tighten `SvgShapeSpec`, `SvgDetailLineSpec`, `SilhouetteShapeSpec`, `BodyMapRegionSpec`, and `BodyMapLayerSpec`:

```ts
export interface SvgStrokeStyle {
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
}

export type SvgDetailLineSpec = (
  | { kind: 'path'; d: string }
  | { kind: 'line'; x1: number; y1: number; x2: number; y2: number }
) &
  SvgStrokeStyle;

export type SvgShapeSpec =
  | ({ kind: 'path'; d: string; fill?: string } & SvgStrokeStyle)
  | ({ kind: 'line'; x1: number; y1: number; x2: number; y2: number } & SvgStrokeStyle)
  | { kind: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { kind: 'rect'; x: number; y: number; width: number; height: number; rx?: number };

export interface SilhouetteShapeSpec {
  shape: SvgShapeSpec;
  className: 'body-silhouette' | 'body-detail-line';
}

export interface BodyMapRegionSpec {
  regionId: string;
  muscleId: MuscleId;
  shapes: readonly SvgShapeSpec[];
  /** Interior striation/fiber lines; renderer defaults to fill="none", stroke="currentColor", pointerEvents="none". */
  detailLines?: readonly SvgDetailLineSpec[];
}

export interface BodyMapLayerSpec {
  layer: MuscleMapLayer;
  viewBox: string;
  views: Record<
    BodyView,
    {
      ariaLabel: string;
      silhouette: readonly SilhouetteShapeSpec[];
      regions: readonly BodyMapRegionSpec[];
    }
  >;
}
```

- On `MuscleDefinition`, add `layers?: readonly MuscleMapLayer[];` (when omitted, the muscle belongs solely to `[mapLayer]`) and update stale comments on `ExerciseCategory` / `plannedSubMuscles` to remove `"POC"`.
- Note: `Exercise.primaryMuscle` stays typed as `MuscleId`.

- [ ] **Step 2: Run typecheck**

Run: `npm run typecheck`
Expected: Fails only at `MUSCLE_MAP` initialization (`src/data/muscles.ts`) until Task 3 populates the 21 new entries — verify no unrelated type errors appear. (Or apply Task 1 + Task 3 before committing so every commit stays green!)

---

### Task 2: Extract Shared Silhouette Geometry (`src/data/body-map/shared.ts`)

**Files:**
- Create: `src/data/body-map/shared.ts`
- Modify: `src/data/body-map/standard.ts`

- [ ] **Step 1: Create `src/data/body-map/shared.ts` exporting `readonly` silhouette constants**

Move `BODY_MAP_VIEWBOX`, `TORSO_SILHOUETTE`, `SHARED_BASE_SILHOUETTE` (head, neck, hands, feet, dashed midline, knee ovals), and `FRONT_PELVIS_SILHOUETTE` verbatim from `src/data/body-map/standard.ts` into `src/data/body-map/shared.ts`, exporting all four (`SHARED_BASE_SILHOUETTE: readonly SilhouetteShapeSpec[]`), and place the parenthetical comment directly above `SHARED_BASE_SILHOUETTE`.

- [ ] **Step 2: Update `src/data/body-map/standard.ts` to import from `./shared`**

Replace the local constants in `src/data/body-map/standard.ts` with `import { BODY_MAP_VIEWBOX, FRONT_PELVIS_SILHOUETTE, SHARED_BASE_SILHOUETTE, TORSO_SILHOUETTE } from './shared';` and re-export `BODY_MAP_VIEWBOX` if needed (`tests` / callers can import from either). Use `satisfies BodyMapLayerSpec` so `STANDARD_BODY_MAP.layer` keeps literal type `'standard'`.

---

### Task 3: Split `src/data/muscles/` (`standard.ts` + `intermediate.ts` + Aggregator)

**Files:**
- Create: `src/data/muscles/standard.ts`
- Create: `src/data/muscles/intermediate.ts`
- Modify: `src/data/muscles.ts`

- [ ] **Step 1: Move the 12 v1 definitions into `src/data/muscles/standard.ts`**

Add `layers: ['standard', 'intermediate']` to the 5 muscles reused verbatim on the `Intermediate` map (`lower-back`, `biceps`, `triceps`, `quads`, `hamstrings`). Leave the other 7 with `layers: ['standard']` (since they subdivide on `Intermediate`). Keep `plannedV1Count: 2`.

- [ ] **Step 2: Create `src/data/muscles/intermediate.ts` with all 21 new sub-muscles**

Exact hierarchy and views (every node has `mapLayer: 'intermediate'`, `plannedV1Count: 0` where no dedicated primary exists yet):

| `id` | `name` | `latinName` | `parentMuscleId` | `views` |
| --- | --- | --- | --- | --- |
| `upper-chest` | `Upper Chest` | `Pectoralis Major (Clavicular Head)` | `chest` | `['front']` |
| `mid-lower-chest` | `Mid & Lower Chest` | `Pectoralis Major (Sternal / Costal)` | `chest` | `['front']` |
| `traps` | `Traps` | `Trapezius` | `upper-back-lats` | `['front', 'back']` |
| `lats` | `Lats` | `Latissimus Dorsi` | `upper-back-lats` | `['back']` |
| `rhomboids-mid-back` | `Rhomboids & Mid Back` | `Rhomboideus Major & Minor` | `upper-back-lats` | `['back']` |
| `anterior-deltoid` | `Front Deltoid` | `Deltoideus (Anterior)` | `shoulders` | `['front']` |
| `lateral-deltoid` | `Side Deltoid` | `Deltoideus (Lateral)` | `shoulders` | `['front', 'back']` |
| `posterior-deltoid` | `Rear Deltoid` | `Deltoideus (Posterior)` | `shoulders` | `['back']` |
| `brachialis` | `Brachialis` | `Brachialis` | `biceps` | `['front']` |
| `wrist-flexors` | `Wrist Flexors` | `Flexor Carpi Group` | `forearms` | `['front']` |
| `wrist-extensors` | `Wrist Extensors` | `Extensor Carpi Group` | `forearms` | `['back']` |
| `abs` | `Abs` | `Rectus Abdominis` | `core` | `['front']` |
| `obliques` | `Obliques` | `Obliquus Externus & Internus` | `core` | `['front']` |
| `gluteus-maximus` | `Gluteus Maximus` | `Gluteus Maximus` | `glutes` | `['back']` |
| `gluteus-medius` | `Gluteus Medius` | `Gluteus Medius` | `glutes` | `['back']` |
| `hip-flexors` | `Hip Flexors` | `Iliopsoas & TFL` | `quads` | `['front']` |
| `adductors` | `Adductors` | `Adductor Longus & Magnus` | `quads` | `['front']` |
| `abductors` | `Abductors` | `Tensor Fasciae Latae & Glute Min.` | `glutes` | `['front']` |
| `gastrocnemius` | `Upper Calves` | `Gastrocnemius` | `calves` | `['back']` |
| `soleus` | `Lower Calves` | `Soleus` | `calves` | `['back']` |
| `tibialis-anterior` | `Shins` | `Tibialis Anterior` | `calves` | `['front']` |

*(Count check: 21 new + 5 reused `standard` = **26** active regions/muscles on `Intermediate`; 12 `standard` + 21 `intermediate` = **33** total definitions in `MUSCLES`.)*

- [ ] **Step 3: Update `src/data/muscles.ts` aggregator**

Export `EQUIPMENT_OPTIONS`, `MAP_LAYER_OPTIONS`:
```ts
export const MAP_LAYER_OPTIONS: {
  id: MuscleMapLayer;
  label: string;
  available: boolean;
  hint: string;
}[] = [
  { id: 'standard', label: 'Basic', available: true, hint: '12 major muscle groups' },
  { id: 'intermediate', label: 'Intermediate', available: true, hint: '26 sub-groups' },
  { id: 'detailed', label: 'Advanced', available: false, hint: '38 muscles — coming in Sprint 10.1-C' },
];
```
Aggregate `MUSCLES = [...STANDARD_MUSCLES, ...INTERMEDIATE_MUSCLES]` and build `MUSCLE_MAP: Record<MuscleId, MuscleDefinition>`.

- [ ] **Step 4: Commit Tasks 1–3 together once `typecheck` passes**

Run: `npm run typecheck`
Expected: Exit `0`.

```bash
git add src/types/exercise.ts src/data/body-map/shared.ts src/data/body-map/standard.ts src/data/muscles/standard.ts src/data/muscles/intermediate.ts src/data/muscles.ts
git commit -m "feat: add Intermediate muscle hierarchy and shared silhouette constants"
```

---

### Task 4: Extend `muscleTree.ts`, `validate-data.mjs`, and Unit Tests (TDD)

**Files:**
- Modify: `src/lib/muscleTree.ts`
- Modify: `tests/muscleTree.test.ts`
- Modify: `scripts/validate-data.mjs`

- [ ] **Step 1: Add failing tests in `tests/muscleTree.test.ts`**

Add tests covering:
1. `STANDARD_BODY_MAP.layer === 'standard'` and non-empty `silhouette` / `ariaLabel` on both views.
2. `muscleAppearsOnLayer(muscle, layer)` returns `true` for `layers.includes(layer)` when `layers` is set, otherwise `mapLayer === layer`.
3. `resolveRoleMapForLayer(activations, layer, muscles)`:
   - Maps leaf activation (`mid-lower-chest`, `'primary'`) onto `standard` mini-map key `'chest': 'primary'`.
   - Enforces precedence `primary > secondary > stabilizer` when two child activations roll up to the same parent (e.g. `gluteus-maximus: secondary` + `gluteus-medius: stabilizer` → `glutes: 'secondary'`).
   - Maps parent activation (`core`, `'stabilizer'`) down onto `intermediate`? **No** — stays on exact node unless a leaf matches, so keep direction honest (child → ancestor roll-up for coarse maps, exact match on same layer).
4. `validateBodyMapLayer` uses `muscleAppearsOnLayer` and flags empty `d.trim()` path strings.

- [ ] **Step 2: Run `npm run test:tree` to confirm failure**

Expected: Missing exports `muscleAppearsOnLayer` / `resolveRoleMapForLayer`.

- [ ] **Step 3: Implement updates in `src/lib/muscleTree.ts`**

```ts
export function muscleAppearsOnLayer<T extends MuscleNodeLike>(muscle: T, layer: MapLayer): boolean {
  if (muscle.layers && muscle.layers.length > 0) {
    return muscle.layers.includes(layer);
  }
  return muscle.mapLayer === layer;
}

const ROLE_PRIORITY: Record<MuscleRole, number> = {
  primary: 3,
  secondary: 2,
  stabilizer: 1,
};

/**
 * Projects fine-grained activations onto the muscles visible on `targetLayer`
 * using ancestor roll-up with precedence: primary > secondary > stabilizer.
 */
export function resolveRoleMapForLayer<T extends MuscleNodeLike>(
  activations: readonly { muscleId: string; role: MuscleRole }[],
  targetLayer: MapLayer,
  muscles: readonly T[],
): Partial<Record<string, MuscleRole>> {
  const index = buildMuscleIndex(muscles);
  const result: Partial<Record<string, MuscleRole>> = {};

  const assign = (id: string, role: MuscleRole) => {
    const prev = result[id];
    if (!prev || ROLE_PRIORITY[role] > ROLE_PRIORITY[prev]) {
      result[id] = role;
    }
  };

  for (const act of activations) {
    const node = index.get(act.muscleId);
    if (!node) continue;
    if (muscleAppearsOnLayer(node, targetLayer)) {
      assign(node.id, act.role);
      continue;
    }
    for (const ancestor of getAncestors(node.id, muscles)) {
      if (muscleAppearsOnLayer(ancestor, targetLayer)) {
        assign(ancestor.id, act.role);
        break;
      }
    }
  }
  return result;
}
```
Also update `validateBodyMapLayer` to:
- Check `muscleAppearsOnLayer(muscle, spec.layer)` instead of `muscle.mapLayer !== spec.layer`.
- Flag `shape.kind === 'path' && shape.d.trim().length === 0`.
- Reject duplicate `regionId` across **both** views (layer-wide uniqueness) so DOM selectors stay unambiguous.

- [ ] **Step 4: Run `npm run test:tree && npm run typecheck` and commit**

Expected: All tests pass, `tsc --noEmit` exits `0`.

```bash
git add src/lib/muscleTree.ts tests/muscleTree.test.ts
git commit -m "feat: add layer membership and mini-map role roll-up helpers"
```

---

### Task 5: Build Declarative `Intermediate` SVG Map (`src/data/body-map/intermediate.ts`)

**Files:**
- Create: `src/data/body-map/intermediate.ts`
- Modify: `tests/muscleTree.test.ts` (add `INTERMEDIATE_BODY_MAP` integrity test)
- Modify: `scripts/validate-data.mjs` (validate `BODY_MAP_LAYERS`, filter `*_EXERCISES`, duplicate `muscleId` per exercise, subtree parity)

- [ ] **Step 1: Add `INTERMEDIATE_BODY_MAP` test in `tests/muscleTree.test.ts`**

Verify:
- `INTERMEDIATE_BODY_MAP.layer === 'intermediate'`
- `INTERMEDIATE_BODY_MAP.viewBox === BODY_MAP_VIEWBOX` (`'0 0 340 600'`)
- `validateBodyMapLayer(INTERMEDIATE_BODY_MAP, MUSCLES)` returns `[]`
- `traps` appears on **both** `front` and `back` views
- `front` lower leg renders `tibialis-anterior` (NOT `calves`), and `back` lower leg renders `gastrocnemius` + `soleus`.

- [ ] **Step 2: Author `src/data/body-map/intermediate.ts` geometry on the shared `340×600` silhouette**

Import `BODY_MAP_VIEWBOX`, `TORSO_SILHOUETTE`, `SHARED_BASE_SILHOUETTE`, `FRONT_PELVIS_SILHOUETTE` from `./shared`. Split regions cleanly with comfortable ≥14px hit targets in top-to-bottom tab order:
- **Front (15 unique `regionId`s):**
  1. `int-front-traps` (`traps`) — sloped collar wedges `y: 78..105` flanking neck `x: 120..157` / `x: 183..220`
  2. `int-front-anterior-deltoid` (`anterior-deltoid`) — inner-front shoulder cap
  3. `int-front-lateral-deltoid` (`lateral-deltoid`) — outer shoulder strip
  4. `int-front-upper-chest` (`upper-chest`) — upper clavicular band `y: 105..131`
  5. `int-front-mid-lower-chest` (`mid-lower-chest`) — sternal/costal band `y: 132..166`
  6. `int-front-abs` (`abs`) — center 6-pack column `x: 147..193, y: 168..272`
  7. `int-front-obliques` (`obliques`) — left/right waist flanks `x: 124..146` / `x: 194..216`
  8. `int-front-biceps` (`biceps`) — inner/center upper arm
  9. `int-front-brachialis` (`brachialis`) — outer-lower upper-arm wedge above elbow
  10. `int-front-wrist-flexors` (`wrist-flexors`) — anterior forearm
  11. `int-front-hip-flexors` (`hip-flexors`) — diagonal front hip crease bands `y: 274..304`
  12. `int-front-abductors` (`abductors`) — outer-upper hip/TFL strips `y: 288..330`
  13. `int-front-quads` (`quads`) — main front thigh `y: 300..412`
  14. `int-front-adductors` (`adductors`) — inner thigh wedges `y: 312..392`
  15. `int-front-tibialis-anterior` (`tibialis-anterior`) — front shin `y: 434..542`
- **Back (13 unique `regionId`s):**
  1. `int-back-traps` (`traps`) — upper diamond kite `y: 84..148`
  2. `int-back-posterior-deltoid` (`posterior-deltoid`) — rear shoulder cap
  3. `int-back-lateral-deltoid` (`lateral-deltoid`) — outer shoulder cap
  4. `int-back-rhomboids-mid-back` (`rhomboids-mid-back`) — inner scapular panel `y: 126..176`
  5. `int-back-lats` (`lats`) — sweeping V-taper flanks `y: 136..212`
  6. `int-back-lower-back` (`lower-back`) — lumbar erectors `y: 212..266`
  7. `int-back-triceps` (`triceps`) — posterior upper arm (reused from `standard.ts`)
  8. `int-back-wrist-extensors` (`wrist-extensors`) — posterior forearm
  9. `int-back-gluteus-medius` (`gluteus-medius`) — upper-outer hip crescent `y: 264..294`
  10. `int-back-gluteus-maximus` (`gluteus-maximus`) — main glute cheeks `y: 274..330`
  11. `int-back-hamstrings` (`hamstrings`) — posterior thigh (reused from `standard.ts`)
  12. `int-back-gastrocnemius` (`gastrocnemius`) — upper twin-belly calf `y: 434..496`
  13. `int-back-soleus` (`soleus`) — lower/outer lower-leg taper `y: 492..542`

*(Note: verify zero overlapping hit-boxes visually in Task 9 browser QA; tune Q/L Bezier curves in `intermediate.ts` if any sliver reads narrow or overlaps adjacent muscles.)*

- [ ] **Step 3: Upgrade `scripts/validate-data.mjs`**

1. Import `INTERMEDIATE_BODY_MAP` and iterate `const BODY_MAP_LAYERS = [STANDARD_BODY_MAP, INTERMEDIATE_BODY_MAP]`.
2. Filter module exports with `Object.entries(mod).filter(([k, v]) => k.endsWith('_EXERCISES') && Array.isArray(v))`.
3. Add per-exercise duplicate `muscleId` check inside `ex.activations`.
4. Add `if (!ex || typeof ex !== 'object')` guard and `else` failures when `relatedSlugs`, `vectorFrames`, or `sources` are not arrays.
5. Relax `primaryMuscle` parity check to:
   `const primarySubtree = getSubtreeIds(ex.primaryMuscle, MUSCLES);`
   `if (!ex.activations.some((a) => a.role === 'primary' && primarySubtree.has(a.muscleId)))` → push failure.

- [ ] **Step 4: Verify and commit**

Run: `npm run test:tree && npm run test:schema && npm run typecheck`
Expected: All pass (`33` muscles, `standard` 7F/8B regions, `intermediate` 15F/13B regions).

```bash
git add src/data/body-map/intermediate.ts tests/muscleTree.test.ts scripts/validate-data.mjs
git commit -m "feat: add declarative Intermediate body-map spec and multi-layer validation"
```

---

### Task 6: Add `useMapLayer` + `useBodyMapLayer`, Hatched Secondary Styles & `BodyMapSvg` States

**Files:**
- Create: `src/hooks/useMapLayer.ts`
- Modify: `src/index.css`
- Modify: `src/components/body-map/BodyMapSvg.tsx`

- [ ] **Step 1: Create `src/hooks/useMapLayer.ts`**

Follow the exact `useDrawingMode.ts` convention:
- Storage key: `'muscleguru_map_layer'`.
- URL query param `?layer=standard|intermediate` takes precedence over `localStorage` on load; setting the layer updates both `localStorage` and `?layer=` (omit `?layer=standard` to keep `/` clean!).
- Guard `'detailed'` behind `AVAILABLE_LAYERS` (`['standard', 'intermediate']` in Sprint 10.1-B; falls back to `'standard'` if someone manually enters `?layer=detailed` before Sprint 10.1-C).
- `useBodyMapLayer(layer)`: returns `{ spec: BodyMapLayerSpec; isLoading: boolean }`, returning `STANDARD_BODY_MAP` immediately and lazily importing `../data/body-map/intermediate` when `layer === 'intermediate'` (cached in a module-level `Map<MuscleMapLayer, BodyMapLayerSpec>` so switching back is instant!).

- [ ] **Step 2: Add secondary-only hatched tint, empty-layer style, and subtle cross-fade in `src/index.css`**

```css
/* SVG pattern or diagonal hatching applied cleanly for secondary-only sub-muscles */
.muscle-region.is-secondary-only {
  fill: url(#hatch-secondary);
  stroke: #64748b;
  stroke-width: 1.3;
}

.muscle-region.is-secondary-only:hover,
.muscle-region.is-secondary-only:focus-visible,
.muscle-region.is-secondary-only.is-hovered {
  fill: rgba(217, 119, 6, 0.24);
  stroke: #d97706;
  stroke-width: 2;
}

.muscle-region.is-empty-layer {
  fill: #f1f5f9;
  stroke: #cbd5e1;
  stroke-dasharray: 3 2;
  opacity: 0.65;
}

.body-map-svg-main {
  transition: opacity 0.14s ease;
}

.body-map-svg-main.is-transitioning {
  opacity: 0.55;
}
```

- [ ] **Step 3: Update `src/components/body-map/BodyMapSvg.tsx`**

1. Define `<defs><pattern id="hatch-secondary" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">...</pattern></defs>` inside `<svg>` when `interactive && !roleMap`.
2. Distinguish 3 visual states cleanly:
   - `primaryCount > 0` → default active `.muscle-region`
   - `primaryCount === 0 && secondaryCount > 0 && equipmentFilter === 'all'` → clickable `.muscle-region.is-secondary-only` (hatched amber-neutral tint; clicking opens `/muscles/:id` showing **`Also Trains`**!)
   - `primaryCount === 0 && secondaryCount === 0 && equipmentFilter === 'all'` → clickable `.muscle-region.is-empty-layer` (dashed outline, tooltip `"0 guides yet — planned next"`)
   - When `equipmentFilter !== 'all' && primaryCount === 0` → keep existing `.is-dimmed` behavior (plus honest `aria-label` reporting secondary/stabilizer matches!).
3. Fix `hasRoleMap = Boolean(roleMap)` memo dependency (minor review nit from Sprint 10.1-A).
4. In `roleMap` mode, accept `roleMap?: Partial<Record<MuscleId, MuscleRole>>` already resolved by the caller via `resolveRoleMapForLayer` (keeping `BodyMapSvg` simple!).
5. Add optional `isTransitioning?: boolean` prop toggling `.is-transitioning`.

- [ ] **Step 4: Run `npm run typecheck && npm run test:tree` and commit**

```bash
git add src/hooks/useMapLayer.ts src/index.css src/components/body-map/BodyMapSvg.tsx
git commit -m "feat: add lazy layer loader, hatched secondary states, and URL/storage sync"
```

---

### Task 7: Remap All 24 Existing Exercises' `activations[]` to `Intermediate` Leaf IDs

**Files:**
- Modify: `src/data/exercises/chest.ts`, `back.ts`, `shoulders.ts`, `arms.ts`, `core.ts`, `legs.ts`
- Modify: `src/data/exercises.ts` (add module-level memo cache on `getMuscleExerciseMatches` keyed by `` `${muscleId}|${equipment}|${difficulty}` `` + clarify JSDoc that `secondary` includes stabilizers).

Keep `primaryMuscle` at the accurate leaf ID where clean **OR** parent where an exercise genuinely spans both sub-regions (e.g., *Standing Calf Raise* → `gastrocnemius`, *Seated Calf Raise* → `soleus`, *Dumbbell Lateral Raise* → `lateral-deltoid`). Keep every exercise's `%` total strictly equal to **`100`**, and preserve all existing coaching copy, pose keys, and `.webp` paths!

| Module | Exercise `slug` | Updated `primaryMuscle` | Exact Remapped `activations[]` (sum = 100) |
| --- | --- | --- | --- |
| `chest.ts` | `push-up` | `mid-lower-chest` | `mid-lower-chest:primary:55`, `triceps:secondary:20`, `anterior-deltoid:secondary:15`, `abs:stabilizer:10` |
| `chest.ts` | `barbell-bench-press` | `mid-lower-chest` | `mid-lower-chest:primary:60`, `triceps:secondary:20`, `anterior-deltoid:secondary:15`, `rhomboids-mid-back:stabilizer:5` |
| `back.ts` | `one-arm-dumbbell-row` | `lats` | `lats:primary:48`, `rhomboids-mid-back:secondary:14`, `biceps:secondary:18`, `posterior-deltoid:secondary:12`, `wrist-flexors:stabilizer:8` |
| `back.ts` | `lat-pulldown` | `lats` | `lats:primary:60`, `biceps:secondary:22`, `wrist-flexors:secondary:10`, `abs:stabilizer:8` |
| `back.ts` | `bird-dog` | `lower-back` | `lower-back:primary:48`, `gluteus-maximus:secondary:27`, `abs:stabilizer:25` |
| `back.ts` | `45-back-extension` | `lower-back` | `lower-back:primary:45`, `gluteus-maximus:secondary:30`, `hamstrings:secondary:25` |
| `shoulders.ts` | `dumbbell-overhead-press` | `anterior-deltoid` | `anterior-deltoid:primary:42`, `lateral-deltoid:secondary:16`, `triceps:secondary:24`, `abs:stabilizer:18` |
| `shoulders.ts` | `dumbbell-lateral-raise` | `lateral-deltoid` | `lateral-deltoid:primary:75`, `traps:secondary:15`, `wrist-extensors:stabilizer:10` |
| `arms.ts` | `dumbbell-bicep-curl` | `biceps` | `biceps:primary:78`, `wrist-flexors:secondary:14`, `anterior-deltoid:stabilizer:8` |
| `arms.ts` | `hammer-curl` | `brachialis` | `brachialis:primary:44`, `biceps:secondary:20`, `wrist-extensors:secondary:30`, `anterior-deltoid:stabilizer:6` |
| `arms.ts` | `cable-tricep-pushdown` | `triceps` | `triceps:primary:84`, `wrist-flexors:stabilizer:8`, `abs:stabilizer:8` |
| `arms.ts` | `overhead-dumbbell-tricep-extension` | `triceps` | `triceps:primary:82`, `abs:stabilizer:12`, `anterior-deltoid:stabilizer:6` |
| `arms.ts` | `dead-hang` | `wrist-flexors` | `wrist-flexors:primary:62`, `lats:secondary:24`, `traps:stabilizer:14` |
| `arms.ts` | `dumbbell-wrist-curl` | `wrist-flexors` | `wrist-flexors:primary:90`, `biceps:stabilizer:10` |
| `core.ts` | `dead-bug` | `abs` | `abs:primary:76`, `hip-flexors:secondary:14`, `anterior-deltoid:stabilizer:10` |
| `core.ts` | `plank` | `abs` | `abs:primary:46`, `obliques:secondary:16`, `anterior-deltoid:secondary:18`, `gluteus-maximus:stabilizer:12`, `quads:stabilizer:8` |
| `legs.ts` | `barbell-back-squat` | `quads` | `quads:primary:46`, `gluteus-maximus:secondary:28`, `lower-back:stabilizer:14`, `abs:stabilizer:12` |
| `legs.ts` | `standing-calf-raise` | `gastrocnemius` | `gastrocnemius:primary:90`, `abs:stabilizer:10` |
| `legs.ts` | `seated-calf-raise` | `soleus` | `soleus:primary:94`, `quads:stabilizer:6` |
| `legs.ts` | `glute-bridge` | `gluteus-maximus` | `gluteus-maximus:primary:64`, `hamstrings:secondary:22`, `abs:stabilizer:14` |
| `legs.ts` | `barbell-hip-thrust` | `gluteus-maximus` | `gluteus-maximus:primary:70`, `hamstrings:secondary:15`, `quads:secondary:10`, `abs:stabilizer:5` |
| `legs.ts` | `dumbbell-reverse-lunge` | `quads` | `quads:primary:48`, `gluteus-maximus:secondary:26`, `gluteus-medius:secondary:8`, `hamstrings:secondary:10`, `abs:stabilizer:8` |
| `legs.ts` | `dumbbell-romanian-deadlift` | `hamstrings` | `hamstrings:primary:52`, `gluteus-maximus:secondary:28`, `lower-back:stabilizer:14`, `wrist-flexors:stabilizer:6` |
| `legs.ts` | `lying-leg-curl` | `hamstrings` | `hamstrings:primary:86`, `gastrocnemius:secondary:14` |

*(Verify roll-up math after remapping: every single `Basic` parent group still rolls up to **exactly 2 primary exercises**! Zero double-counting!)*

- [ ] **Step 1: Add memo cache to `getMuscleExerciseMatches` in `src/data/exercises.ts`**
- [ ] **Step 2: Apply the exact remapping table across all 6 files in `src/data/exercises/`** (updating human-readable `label` only where split, e.g., `Mid/Lower Chest`, `Lats`, `Rhomboids & Mid Back`, `Obliques`, `Gluteus Medius`, `Brachialis`).
- [ ] **Step 3: Verify `Basic` roll-up parity (`2` primary per `standard` muscle) + run `test:schema`**

Run: `npm run test:schema && npm run test:tree && npm run typecheck`
Expected: All pass; quick inline Node check confirms all 12 `standard` muscles still roll up to exactly `2` primary exercises.

- [ ] **Step 4: Commit**

```bash
git add src/data/exercises.ts src/data/exercises/
git commit -m "feat: remap 24 exercise activations to Intermediate leaf muscle IDs"
```

---

### Task 8: Wire UI (`HomePage`, `MuscleDetailPage`, `ExercisesDirectoryPage`, `ExerciseDetailPage`, `SearchModal`)

**Files:**
- Modify: `src/pages/HomePage.tsx`
- Modify: `src/pages/MuscleDetailPage.tsx`
- Modify: `src/pages/ExercisesDirectoryPage.tsx`
- Modify: `src/pages/ExerciseDetailPage.tsx`
- Modify: `src/components/layout/SearchModal.tsx`

- [ ] **Step 1: `HomePage.tsx` — Level selector + honest secondary-only dock/tooltip**
  - Add `[Basic | Intermediate | Advanced]` segmented pill control beside `[Front | Back]` (`role="tablist"`, `aria-label="Map detail level"`, `Advanced` disabled with `title="Coming in Sprint 10.1-C"`).
  - Use `const [mapLayer, setMapLayer] = useMapLayer();` and `const { spec: layerSpec, isLoading } = useBodyMapLayer(mapLayer);`.
  - Pass `layerSpec` and `isTransitioning={isLoading}` to `<BodyMapSvg />`.
  - Update Quick Jump toggle label to show active layer's muscle count (`Quick jump: 12 muscle list` on Basic, `26 muscle list` on Intermediate) and filter buttons via `muscleAppearsOnLayer(m, mapLayer)`.
  - Update hover dock & cursor tooltip to display `"N secondary/stabilizer match..."` when `primary === 0 && secondary > 0`, and `"0 guides yet — planned next"` when both are `0`.
  - Keep **zero** headlines or intro copy above the map.

- [ ] **Step 2: `MuscleDetailPage.tsx` — Breadcrumbs, sub-muscle chips & `Also Trains`**
  - Build ancestor breadcrumb chain via `getAncestors(muscle.id, MUSCLES).reverse()` (`Muscle Map / Upper Back & Lats / Traps`).
  - Show direct child links (e.g. clicking `Shoulders` shows clickable pills for `Front Deltoid`, `Side Deltoid`, `Rear Deltoid`).
  - Query `const matches = getMuscleExerciseMatches(muscle.id, equipmentFilter, difficultyFilter)` and unfiltered `allMatches` for header counts.
  - Render **`Primary Exercises`** grid (`matches.primary`) and, when `matches.secondary.length > 0`, **`Also Trains (Secondary / Stabilizer)`** grid (`matches.secondary`) with a concise subtitle explaining these hit the muscle secondarily or as a stabilizer.
  - Mini-map: use `STANDARD_BODY_MAP` with `resolveRoleMapForLayer([{ muscleId: muscle.id, role: 'primary' }], 'standard', MUSCLES)` when viewing a `standard` muscle, or `INTERMEDIATE_BODY_MAP` (lazy-loaded via `useBodyMapLayer`) when viewing an `intermediate` muscle!
  - Remove stale `"queued for v1 batches"` wording in the empty state (`"0 primary exercises yet — check Also Trains below or explore nearby groups."`).

- [ ] **Step 3: `ExercisesDirectoryPage.tsx` — Tree-aware muscle filter**
  - Switch filter check from `ex.primaryMuscle === muscleFilter` to `getMuscleExerciseMatches(muscleFilter, equipmentFilter, difficultyFilter).primary` (so clicking `Chest`, `Shoulders`, `Calves`, etc. rolls up leaf primaries!).
  - Filter muscle pill strip to `STANDARD_MUSCLES` (or toggleable) so the directory stays compact while showing all 12 groups.

- [ ] **Step 4: `ExerciseDetailPage.tsx` — Roll-up mini-maps & ancestor breadcrumbs**
  - Breadcrumb walks `getAncestors(primaryMuscle.id, MUSCLES).reverse()` → `Home / Chest / Mid & Lower Chest / Barbell Bench Press`.
  - Mini Front/Back `BodyMapSvg` uses `resolveRoleMapForLayer(exercise.activations, 'standard', MUSCLES)` so leaf activations (`mid-lower-chest`, `gastrocnemius`, `gluteus-medius`, etc.) light up properly on the `Basic` mini-maps!

- [ ] **Step 5: `SearchModal.tsx` — Search all 33 muscles & remove `'Next batch'`**
  - Show parent label hint on sub-muscles (e.g., `Traps` → meta `Upper Back & Lats • 2 secondary`).
  - Replace `'Next batch'` fallback with honest `'N secondary'` / `'0 guides yet'`.

- [ ] **Step 6: Verify & commit**

Run: `npm run test:tree && npm run test:schema && npm run typecheck && npm run build`
Expected: All 4 exit `0`. Confirm `dist/assets/` emits a **separate lazy chunk** for `intermediate-*.js`!

```bash
git add src/pages/ src/components/layout/SearchModal.tsx
git commit -m "feat: add Basic/Intermediate selector, Also Trains section, and ancestor breadcrumbs"
```

---

### Task 9: Final Browser QA (Desktop `1280×800` & Mobile `375×812`)

- [ ] **Step 1:** Serve `dist/` on `http://127.0.0.1:4180` and verify:
  1. Switching `Basic ⇄ Intermediate` preserves `viewBox="0 0 340 600"` (zero layout shift), updates `?layer=intermediate`, and persists across reload.
  2. `Intermediate` Front renders `traps` and `tibialis-anterior` (front shin); Back renders `traps`, `rhomboids-mid-back`, `lats`, `gastrocnemius`, `soleus`.
  3. Clicking a hatched secondary-only muscle (e.g. `traps`, `obliques`, `gluteus-medius`) opens `/muscles/:id` with **`Also Trains (Secondary / Stabilizer)`** populated (e.g. `Dumbbell Lateral Raise` & `Dead Hang` under `Traps`, `Plank` under `Obliques`, `Dumbbell Reverse Lunge` under `Gluteus Medius`).
  4. `/muscles/chest` shows `Upper Chest` / `Mid & Lower Chest` child chips + 2 rolled-up primary cards (`Push-Up`, `Barbell Bench Press`).
  5. `/exercises/barbell-bench-press` shows `Home / Chest / Mid & Lower Chest / Barbell Bench Press` breadcrumb and lights up `Chest` red on the `Basic` mini-map.
  6. Mobile `375×812`: zero document horizontal overflow on `/` (`Intermediate` view) and `/muscles/traps`.
  7. Zero console errors or 404s.
- [ ] **Step 2:** Stop preview server, confirm clean `git status`, and note any visual SVG tweaks in `intermediate.ts` before starting Sprint 10.1-C.

---

## Self-Review Checklist
- **Spec coverage:** `Intermediate` map (~26 muscles, `traps` F+B, `tibialis-anterior` F, `gastrocnemius`/`soleus` B), `Basic | Intermediate | Advanced` selector, `localStorage` + `?layer=`, lazy-loaded `intermediate.ts`, hatched secondary-only tint, `Also Trains (Secondary / Stabilizer)`, ancestor breadcrumbs, leaf remapping of all 24 exercises, memo cache, and Sprint 10.1-A review follow-ups → all mapped to Tasks 1–9.
- **No placeholders:** Every muscle ID, hierarchy parent, view, activation remapping (all 24 exercises summing to 100), file path, and verification command is explicitly specified.
- **Type consistency:** `MuscleId = StandardMuscleId | IntermediateMuscleId`, `MuscleMapLayer`, `muscleAppearsOnLayer`, `resolveRoleMapForLayer`, and `getMuscleExerciseMatches` stay consistent across every task.
