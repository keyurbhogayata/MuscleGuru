# Sprint 10.1-C — `Advanced` Body Map, Region Zoom Pills & Wave 2 Exercises Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `subagent-driven-development` (recommended) or `executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Prerequisite:** Sprint 10.1-B ([2026-12-29-sprint-10-1b-intermediate-body-map.md](./2026-12-29-sprint-10-1b-intermediate-body-map.md)) must be merged first — this sprint builds directly on `src/data/body-map/shared.ts`, `useMapLayer` / `useBodyMapLayer`, `muscleAppearsOnLayer`, `resolveRoleMapForLayer`, and `Also Trains`.

**Goal:** Enable the **`Advanced` (`detailed`)** body map (38 clickable surface muscles, lazy-loaded), add **`Full | Upper | Core | Legs`** `viewBox` zoom pills for comfortable `375px` mobile tapping on dense maps, and ship **Wave 2 (+16 staple exercises, 24 → 40 total)** filling newly exposed `Intermediate`/`Advanced` zero-primary gaps with Clean Vector pose SVGs (and optional/pending Detailed Anatomy plates).

**Architecture:** Add `DetailedMuscleId` (18 new surface muscles) and `src/data/muscles/detailed.ts`, replacing 6 intermediate parents (`traps`, `biceps`, `triceps`, `abs`, `quads`, `hamstrings`) on the `detailed` map while reusing the other 20 `intermediate`/`standard` nodes (`20 + 18 = 38` clickable regions). Lazy-load `src/data/body-map/detailed.ts` via `useBodyMapLayer`. Implement region zoom by swapping `<svg viewBox>` on the shared `340×600` coordinate system (`overflow: hidden` when zoomed) so strokes stay vector-crisp with zero clipping or raster blur. Split Wave 2 exercises into 3 independently verifiable batches (6 + 5 + 5 = 16).

**Tech Stack:** React 19, Vite 7, Tailwind CSS v4, TypeScript 5.9 (`strict`), React Router 7, Node `>=22.18.0` (`node --test` + `scripts/validate-data.mjs`). Zero new npm dependencies.

---

## Scope Check

- **In scope (Sprint 10.1-C):**
  1. `DetailedMuscleId` (18 new surface muscles) + `src/data/muscles/detailed.ts` + update `layers` on reused nodes + enable `Advanced` in `MAP_LAYER_OPTIONS` and `useMapLayer`.
  2. Lazy-loaded declarative `src/data/body-map/detailed.ts` (38 clickable muscles on Front + Back; `upper-traps` on both Front & Back; honest note keeping deep `transverse-abdominis` as a non-SVG guide tag under `rectus-abdominis`).
  3. **`Full | Upper | Core | Legs`** zoom pill bar (`MapZoomRegion` + `VIEWBOX_BY_ZOOM`) on `Intermediate` & `Advanced` views, plus `overflow-hidden` switching so cropped limbs never bleed over chrome on `375px` mobile.
  4. **Wave 2 Exercise Roster (+16 staples, 24 → 40 total)** across 3 batches, reusing the existing 5 equipment types (`bodyweight`, `dumbbells`, `barbell`, `cable`, `machine`) with researched coaching cues, ≥2 verified HTTPS sources each, and 48 new `VectorPoseFrame` SVG pose frames (`status: 'pending'` allowed on new `anatomyImage` plates until image-gen quota allows backfilling).
  5. Optional head-level leaf activation refinement for existing arms/legs/back staples (`triceps-long-head`, `biceps-long-head`, `rectus-femoris`, `biceps-femoris`, etc.) while preserving `Basic` (`2` per group) and `Intermediate` roll-ups cleanly.
  6. Update `ExercisesDirectoryPage` copy (`"All 40 Exercises"` instead of hardcoded `"All 24 v1 Staple Exercises"` / `"12 muscle groups × 2"`), `Header` live count, and `scripts/validate-data.mjs` (`BODY_MAP_LAYERS = [STANDARD_BODY_MAP, INTERMEDIATE_BODY_MAP, DETAILED_BODY_MAP]`).
  7. Automated tests + full build (confirming separate lazy chunks for `intermediate-*.js` and `detailed-*.js`) + browser QA across desktop and `375px` mobile.
- **Explicitly out of scope (later sprints):**
  - `Joints` pin overlay, stretches, warm-ups, cardio, and yoga/pilates (Section 10.2).
  - Light/Dark mode toggle & Clean Vector primary-shape overhaul for v1 exercises (Section 11).
  - Static prerendering / `sitemap.xml` / `JSON-LD` `HowTo` SEO upgrade (Section 10.3).
  - Backfilling `.webp` anatomy plates for Wave 2 (can run separately once Clean Vector poses are approved, avoiding quota stalls).

## File Structure

| Action | File | Responsibility |
| --- | --- | --- |
| Modify | `src/types/exercise.ts` | Add `DetailedMuscleId` (18 IDs), widen `MuscleId`, add `MapZoomRegion = 'full' \| 'upper' \| 'core' \| 'legs'`, and add 48 new `VectorPoseKey` literals for Wave 2. |
| Create | `src/data/muscles/detailed.ts` | 18 new `Advanced` `MuscleDefinition` entries (`mapLayer: 'detailed'`). |
| Modify | `src/data/muscles/standard.ts`, `src/data/muscles/intermediate.ts`, `src/data/muscles.ts` | Add `'detailed'` to `layers` on the 20 reused nodes; aggregate all **51** total muscle definitions (`12 + 21 + 18`); flip `Advanced` `available: true` in `MAP_LAYER_OPTIONS`. |
| Create | `src/data/body-map/detailed.ts` | Lazy-loaded `DETAILED_BODY_MAP` with 38 clickable muscles sharing `viewBox="0 0 340 600"`. |
| Modify | `src/data/body-map/shared.ts` | Export `MAP_ZOOM_VIEWBOXES` and `MAP_ZOOM_OPTIONS` (`Full \| Upper \| Core \| Legs`). |
| Modify | `src/hooks/useMapLayer.ts` | Enable `'detailed'` layer in `AVAILABLE_LAYERS`, lazy-import `../data/body-map/detailed`, and add `useMapZoom` helper (optional `?zoom=` query sync, auto-resetting to `'full'` when returning to `Basic`). |
| Modify | `src/components/body-map/BodyMapSvg.tsx` & `src/index.css` | Accept `zoom?: MapZoomRegion`, switch `viewBox` to `MAP_ZOOM_VIEWBOXES[zoom]`, apply `overflow-hidden` class when `zoom !== 'full'`, and slightly refine stroke width (`1.1px`) on zoomed views for crisp vector edges. |
| Modify | `src/pages/HomePage.tsx` | Show compact **`Full \| Upper \| Core \| Legs`** pill bar when `mapLayer !== 'standard'`; update quick-jump list count (`38 muscle list` on `Advanced`). |
| Modify | `src/components/exercise/VectorPoseFrame.tsx` | Add 48 modular SVG pose cases (16 Wave 2 exercises × 3 frames: setup/mid/peak-or-return) using existing mannequin, arrow, angle-arc, and guideline primitives. |
| Modify | `src/data/exercises/{chest,back,shoulders,arms,core,legs}.ts` | Append Wave 2 exercises across 3 batches (`6 + 5 + 5 = 16`, total `40`) and refine leaf activations on existing exercises where anatomically honest. |
| Modify | `src/pages/ExercisesDirectoryPage.tsx` | Replace hardcoded `"12 muscle groups × 2"` subtitle with dynamic equipment & total counts computed from `EXERCISES`. |
| Modify | `scripts/validate-data.mjs` & `tests/muscleTree.test.ts` | Add `DETAILED_BODY_MAP` to `BODY_MAP_LAYERS` and add unit tests verifying 38 clickable muscles, `upper-traps` Front+Back, zoom boxes, and `Basic` roll-up parity (`40` total exercises). |

---

### Task 1: Define `DetailedMuscleId`, `detailed.ts` Muscles & Zoom Constants

**Files:**
- Modify: `src/types/exercise.ts`
- Create: `src/data/muscles/detailed.ts`
- Modify: `src/data/muscles/standard.ts`, `src/data/muscles/intermediate.ts`, `src/data/muscles.ts`
- Modify: `src/data/body-map/shared.ts`

- [ ] **Step 1: Add `DetailedMuscleId` (18 surface muscles) and `MapZoomRegion` in `src/types/exercise.ts`**

```ts
export type DetailedMuscleId =
  | 'upper-traps'
  | 'mid-traps'
  | 'lower-traps'
  | 'serratus-anterior'
  | 'teres-major'
  | 'infraspinatus'
  | 'biceps-long-head'
  | 'biceps-short-head'
  | 'triceps-long-head'
  | 'triceps-lateral-head'
  | 'triceps-medial-head'
  | 'brachioradialis'
  | 'rectus-abdominis'
  | 'rectus-femoris'
  | 'vastus-lateralis'
  | 'vastus-medialis'
  | 'biceps-femoris'
  | 'semitendinosus-semimembranosus';

export type MuscleId = StandardMuscleId | IntermediateMuscleId | DetailedMuscleId;
export type MapZoomRegion = 'full' | 'upper' | 'core' | 'legs';
```

*(Note on deep stabilizers: `transverse-abdominis` and `vastus-intermedius` remain listed inside `plannedSubMuscles` / coaching cues rather than fake clickable surface slivers, keeping anatomy biomechanically honest.)*

- [ ] **Step 2: Create `src/data/muscles/detailed.ts`**

| `id` | `name` | `latinName` | `parentMuscleId` | `views` |
| --- | --- | --- | --- | --- |
| `upper-traps` | `Upper Traps` | `Trapezius (Descending)` | `traps` | `['front', 'back']` |
| `mid-traps` | `Mid Traps` | `Trapezius (Transverse)` | `traps` | `['back']` |
| `lower-traps` | `Lower Traps` | `Trapezius (Ascending)` | `traps` | `['back']` |
| `serratus-anterior` | `Serratus Anterior` | `Serratus Anterior` | `chest` | `['front']` |
| `teres-major` | `Teres Major` | `Teres Major` | `upper-back-lats` | `['back']` |
| `infraspinatus` | `Infraspinatus` | `Infraspinatus (Rotator Cuff)` | `upper-back-lats` | `['back']` |
| `biceps-long-head` | `Biceps (Long Head)` | `Biceps Brachii (Caput Longum)` | `biceps` | `['front']` |
| `biceps-short-head` | `Biceps (Short Head)` | `Biceps Brachii (Caput Breve)` | `biceps` | `['front']` |
| `triceps-long-head` | `Triceps (Long Head)` | `Triceps Brachii (Caput Longum)` | `triceps` | `['back']` |
| `triceps-lateral-head` | `Triceps (Lateral Head)` | `Triceps Brachii (Caput Laterale)` | `triceps` | `['back']` |
| `triceps-medial-head` | `Triceps (Medial Head)` | `Triceps Brachii (Caput Mediale)` | `triceps` | `['back']` |
| `brachioradialis` | `Brachioradialis` | `Brachioradialis` | `forearms` | `['front', 'back']` |
| `rectus-abdominis` | `Rectus Abdominis` | `Rectus Abdominis` | `abs` | `['front']` |
| `rectus-femoris` | `Rectus Femoris` | `Rectus Femoris` | `quads` | `['front']` |
| `vastus-lateralis` | `Outer Quad` | `Vastus Lateralis` | `quads` | `['front']` |
| `vastus-medialis` | `Inner Quad (VMO)` | `Vastus Medialis` | `quads` | `['front']` |
| `biceps-femoris` | `Outer Hamstring` | `Biceps Femoris` | `hamstrings` | `['back']` |
| `semitendinosus-semimembranosus` | `Inner Hamstrings` | `Semitendinosus & Semimembranosus` | `hamstrings` | `['back']` |

- [ ] **Step 3: Add `'detailed'` to `layers` on the 20 reused nodes**
  - `standard.ts`: `lower-back` gets `['standard', 'intermediate', 'detailed']`.
  - `intermediate.ts`: add `'detailed'` to all nodes **except** the 6 subdivided ones (`traps`, `abs` — keep `biceps`, `triceps`, `quads`, `hamstrings` on `standard`+`intermediate` only; `obliques`, `upper-chest`, `mid-lower-chest`, `lats`, `rhomboids-mid-back`, `anterior-deltoid`, `lateral-deltoid`, `posterior-deltoid`, `brachialis`, `wrist-flexors`, `wrist-extensors`, `gluteus-maximus`, `gluteus-medius`, `hip-flexors`, `adductors`, `abductors`, `gastrocnemius`, `soleus`, `tibialis-anterior` = 19 + `lower-back` = **20** reused + **18** new = **38** clickable `Advanced` muscles!).
  - Flip `available: true` for `'detailed'` in `MAP_LAYER_OPTIONS` (`src/data/muscles.ts`).

- [ ] **Step 4: Add zoom viewBox presets to `src/data/body-map/shared.ts`**

```ts
export const MAP_ZOOM_VIEWBOXES: Record<MapZoomRegion, string> = {
  full: '0 0 340 600',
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
```

- [ ] **Step 5: Verify & commit**

Wait to commit with Task 2 (`detailed.ts` map) so `validateBodyMapLayer` stays green — or commit types/muscles/shared with `npm run test:tree` checking `validateMuscleTree(MUSCLES)` first.

```bash
npm run typecheck
git add src/types/exercise.ts src/data/muscles/ src/data/muscles.ts src/data/body-map/shared.ts
git commit -m "feat: add 18 Detailed muscles and region zoom viewBox presets"
```

---

### Task 2: Create Lazy-Loaded `DETAILED_BODY_MAP` (`src/data/body-map/detailed.ts`)

**Files:**
- Create: `src/data/body-map/detailed.ts`
- Modify: `tests/muscleTree.test.ts`
- Modify: `scripts/validate-data.mjs`

- [ ] **Step 1: Add `DETAILED_BODY_MAP` test in `tests/muscleTree.test.ts`**

Verify:
- `DETAILED_BODY_MAP.layer === 'detailed'`
- `DETAILED_BODY_MAP.viewBox === '0 0 340 600'`
- `validateBodyMapLayer(DETAILED_BODY_MAP, MUSCLES)` returns `[]`
- Total unique `muscleId`s across front + back equals **`38`**
- `upper-traps` appears on **both** `front` and `back` views; `brachioradialis` appears on **both** `front` and `back` views.

- [ ] **Step 2: Author `src/data/body-map/detailed.ts`**

Build strictly inside the shared `340×600` silhouette (`shared.ts`), ordering regions anatomically top-to-bottom:
- **Front (20 unique `regionId`s):** `det-front-upper-traps`, `det-front-anterior-deltoid`, `det-front-lateral-deltoid`, `det-front-upper-chest`, `det-front-mid-lower-chest`, `det-front-serratus-anterior` *(scalloped lateral ribcage strips below pecs)*, `det-front-rectus-abdominis`, `det-front-obliques`, `det-front-biceps-long-head` *(outer)*, `det-front-biceps-short-head` *(inner)*, `det-front-brachialis`, `det-front-brachioradialis` *(upper-outer forearm ridge)*, `det-front-wrist-flexors`, `det-front-hip-flexors`, `det-front-abductors`, `det-front-vastus-lateralis` *(outer sweep)*, `det-front-rectus-femoris` *(center)*, `det-front-vastus-medialis` *(inner teardrop above knee)*, `det-front-adductors`, `det-front-tibialis-anterior`.
- **Back (21 unique `regionId`s):** `det-back-upper-traps`, `det-back-mid-traps`, `det-back-lower-traps`, `det-back-posterior-deltoid`, `det-back-lateral-deltoid`, `det-back-infraspinatus` *(scapula pocket)*, `det-back-teres-major` *(under rear delt / above lat)*, `det-back-rhomboids-mid-back`, `det-back-lats`, `det-back-lower-back`, `det-back-triceps-lateral-head` *(outer horseshoe)*, `det-back-triceps-long-head` *(inner)*, `det-back-triceps-medial-head` *(lower chevron above elbow, ≥16px wide on `Upper` zoom)*, `det-back-brachioradialis`, `det-back-wrist-extensors`, `det-back-gluteus-medius`, `det-back-gluteus-maximus`, `det-back-biceps-femoris` *(outer)*, `det-back-semitendinosus-semimembranosus` *(inner)*, `det-back-gastrocnemius`, `det-back-soleus`.
- Check: `20 + 21 = 41` regions covering **38** unique muscles (`upper-traps`, `lateral-deltoid`, and `brachioradialis` appear on both Front and Back: `41 - 3 = 38`!).

- [ ] **Step 3: Add `DETAILED_BODY_MAP` to `BODY_MAP_LAYERS` in `scripts/validate-data.mjs`**

- [ ] **Step 4: Run checks & commit**

Run: `npm run test:tree && npm run test:schema && npm run typecheck`
Expected: All pass (`51` total muscle nodes across `3` layers, `detailed`: 20F/21B regions).

```bash
git add src/data/body-map/detailed.ts tests/muscleTree.test.ts scripts/validate-data.mjs
git commit -m "feat: add lazy-loaded Advanced body-map spec (38 muscles)"
```

---

### Task 3: Wire `Advanced` Layer & `Full | Upper | Core | Legs` Zoom Pills

**Files:**
- Modify: `src/hooks/useMapLayer.ts`
- Modify: `src/components/body-map/BodyMapSvg.tsx`
- Modify: `src/index.css`
- Modify: `src/pages/HomePage.tsx`

- [ ] **Step 1: Enable `'detailed'` lazy import + add `useMapZoom` in `src/hooks/useMapLayer.ts`**
  - Add `'detailed'` to `AVAILABLE_LAYERS` and lazy-load `../data/body-map/detailed`.
  - Add `useMapZoom(mapLayer)` defaulting to `'full'`, auto-resetting to `'full'` when switching back to `'standard'`, and syncing optional `?zoom=upper|core|legs` query param.

- [ ] **Step 2: Support `zoom?: MapZoomRegion` in `BodyMapSvg.tsx` & `src/index.css`**
  - Compute `const activeViewBox = zoom === 'full' ? layerSpec.viewBox : MAP_ZOOM_VIEWBOXES[zoom];`
  - Add class `is-zoomed` when `zoom !== 'full'` setting `overflow: hidden;` (prevents cropped anatomy from bleeding over header/dock!).
  - Slightly reduce `.body-map-svg-main.is-zoomed .muscle-region` `stroke-width` to `1.1px` so dense lines (`triceps-medial-head`, `serratus-anterior`) stay razor crisp.
  - Ensure `<defs><pattern id="hatch-secondary" ...>` still renders cleanly on zoomed views.

- [ ] **Step 3: Add `Full | Upper | Core | Legs` pill strip on `HomePage.tsx`**
  - Render only when `mapLayer !== 'standard'` (keeps `Basic` spotless!).
  - Place neatly right beside/under `[Front | Back]` & `[Basic | Intermediate | Advanced]` (wrapping cleanly at `375px` with zero horizontal page overflow).
  - Ensure Quick Jump drawer lists `38` muscles when `mapLayer === 'detailed'`.

- [ ] **Step 4: Run `npm run typecheck && npm run build` & verify separate lazy chunks**

Expected: `dist/assets/` emits separate `intermediate-*.js` AND `detailed-*.js` chunks; initial entry bundle stays slim.

```bash
git add src/hooks/useMapLayer.ts src/components/body-map/BodyMapSvg.tsx src/index.css src/pages/HomePage.tsx
git commit -m "feat: enable Advanced body map and Full/Upper/Core/Legs zoom pills"
```

---

### Task 4: Wave 2 Exercise Batch A — Upper Body (+6, Total 30)

**Files:**
- Modify: `src/types/exercise.ts` (`VectorPoseKey` +18 keys)
- Modify: `src/components/exercise/VectorPoseFrame.tsx` (+18 cases)
- Modify: `src/data/exercises/chest.ts`, `back.ts`, `shoulders.ts`

Before writing each entry, follow the Section 7 Form-Research Protocol (verify against ≥2 authoritative sources: ExRx, ACE, NSCA, ACSM, Stronger By Science; HTTPS URLs only).

| # | Slug | Exercise Name | Target (`primaryMuscle`) | Equipment | Diff | Mechanic / Force | New `VectorPoseKey`s (3 each) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 25 | `incline-dumbbell-press` | Incline Dumbbell Press | `upper-chest` | `dumbbells` | `beginner` | `compound` / `push` | `inclpress-setup`, `inclpress-bottom`, `inclpress-press` |
| 26 | `scapular-push-up` | Scapular Push-Up | `serratus-anterior` | `bodyweight` | `beginner` | `isolation` / `push` | `scappush-setup`, `scappush-retract`, `scappush-protract` |
| 27 | `dumbbell-shrug` | Dumbbell Shrug | `upper-traps` | `dumbbells` | `beginner` | `isolation` / `pull` | `shrug-setup`, `shrug-top`, `shrug-lower` |
| 28 | `cable-face-pull` | Cable Face Pull | `mid-traps` | `cable` | `beginner` | `isolation` / `pull` | `facepull-setup`, `facepull-pull`, `facepull-return` |
| 29 | `prone-y-raise` | Prone Y-Raise | `lower-traps` | `bodyweight` | `beginner` | `isolation` / `pull` | `yraise-setup`, `yraise-lift`, `yraise-lower` |
| 30 | `dumbbell-rear-delt-fly` | Dumbbell Rear Delt Fly | `posterior-deltoid` | `dumbbells` | `beginner` | `isolation` / `pull` | `reardelt-setup`, `reardelt-open`, `reardelt-lower` |

*(Set `anatomyImage.status: 'pending'` on new Wave 2 exercises so Clean Vector ships live with zero broken `<img>` tags or 404s until WebP plates are backfilled separately.)*

- [ ] Research ≥2 verified HTTPS sources per exercise → add entries + `VectorPoseKey`s + `VectorPoseFrame.tsx` SVG cases (simple readable primary body landmarks: head circle, clear torso/bench/cable lines!).
- [ ] Run `npm run test:schema && npm run typecheck`.
- [ ] Commit: `feat: add Wave 2A upper-body exercises (6 guides, 30 total)`.

---

### Task 5: Wave 2 Exercise Batch B — Pull, Arms, Cuff & Core (+5, Total 35)

**Files:**
- Modify: `src/types/exercise.ts` (`VectorPoseKey` +15 keys)
- Modify: `src/components/exercise/VectorPoseFrame.tsx` (+15 cases)
- Modify: `src/data/exercises/back.ts`, `arms.ts`, `core.ts`

| # | Slug | Exercise Name | Target (`primaryMuscle`) | Equipment | Diff | Mechanic / Force | New `VectorPoseKey`s (3 each) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 31 | `bodyweight-pull-up` | Pull-Up | `lats` | `bodyweight` | `intermediate` | `compound` / `pull` | `pullup-hang`, `pullup-top`, `pullup-lower` |
| 32 | `cable-external-rotation` | Cable External Rotation | `infraspinatus` | `cable` | `beginner` | `isolation` / `pull` | `extrot-setup`, `extrot-open`, `extrot-return` |
| 33 | `dumbbell-reverse-wrist-curl` | Dumbbell Reverse Wrist Curl | `wrist-extensors` | `dumbbells` | `beginner` | `isolation` / `pull` | `revwrist-stretch`, `revwrist-lift`, `revwrist-lower` |
| 34 | `side-plank` | Side Plank | `obliques` | `bodyweight` | `beginner` | `isolation` / `isometric` | `sideplank-setup`, `sideplank-hold`, `sideplank-cue` |
| 35 | `hanging-knee-raise` | Hanging Knee Raise | `hip-flexors` | `bodyweight` | `beginner` | `compound` / `pull` | `kneeraise-hang`, `kneeraise-top`, `kneeraise-lower` |

*(Also note: refine `dumbbell-bicep-curl` / `overhead-dumbbell-tricep-extension` / `cable-tricep-pushdown` / `barbell-back-squat` / `dumbbell-romanian-deadlift` optional secondary tags if helpful, keeping `primaryMuscle` honest — e.g. `overhead-dumbbell-tricep-extension` → `triceps-long-head`, `cable-tricep-pushdown` → `triceps-lateral-head` or keep `triceps` as parent + balanced head split!)*

- [ ] Research ≥2 verified HTTPS sources per exercise → add entries + `VectorPoseKey`s + `VectorPoseFrame.tsx` SVG cases.
- [ ] Run `npm run test:schema && npm run typecheck`.
- [ ] Commit: `feat: add Wave 2B pull, cuff, forearm, and core exercises (5 guides, 35 total)`.

---

### Task 6: Wave 2 Exercise Batch C — Legs & Hips (+5, Total 40)

**Files:**
- Modify: `src/types/exercise.ts` (`VectorPoseKey` +15 keys)
- Modify: `src/components/exercise/VectorPoseFrame.tsx` (+15 cases)
- Modify: `src/data/exercises/legs.ts`
- Modify: `src/pages/ExercisesDirectoryPage.tsx` (dynamic `"All 40 Exercises"` + dynamic equipment count line)

| # | Slug | Exercise Name | Target (`primaryMuscle`) | Equipment | Diff | Mechanic / Force | New `VectorPoseKey`s (3 each) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 36 | `bulgarian-split-squat` | Bulgarian Split Squat | `quads` | `dumbbells` | `intermediate` | `compound` / `squat` | `bss-setup`, `bss-bottom`, `bss-drive` |
| 37 | `leg-extension` | Leg Extension | `rectus-femoris` | `machine` | `beginner` | `isolation` / `push` | `legext-setup`, `legext-top`, `legext-lower` |
| 38 | `side-lying-hip-abduction` | Side-Lying Hip Abduction | `gluteus-medius` | `bodyweight` | `beginner` | `isolation` / `push` | `hipabd-setup`, `hipabd-lift`, `hipabd-lower` |
| 39 | `side-lying-adductor-lift` | Side-Lying Adductor Lift | `adductors` | `bodyweight` | `beginner` | `isolation` / `pull` | `hipadd-setup`, `hipadd-lift`, `hipadd-lower` |
| 40 | `wall-tibialis-raise` | Wall Tibialis Raise | `tibialis-anterior` | `bodyweight` | `beginner` | `isolation` / `pull` | `tibraise-setup`, `tibraise-top`, `tibraise-lower` |

**Equipment balance after Wave 2 (40 total):** Bodyweight (`7 + 8 = 15`), Dumbbells (`9 + 5 = 14`), Barbell (`3`), Cable (`2 + 2 = 4`), Machine (`3 + 1 = 4`) — zero dead filters, no new equipment enums needed! Note: keep `bulgarian-split-squat` honestly targeted at `quads` (with `rectus-femoris` / `vastus-lateralis` / `vastus-medialis` in `activations[]` or `quads` roll-up) rather than implying single-head isolation on a compound lift.

- [ ] Research ≥2 verified HTTPS sources per exercise → add entries + `VectorPoseKey`s + `VectorPoseFrame.tsx` SVG cases.
- [ ] Update `src/pages/ExercisesDirectoryPage.tsx` subtitle to compute total & per-equipment counts dynamically from `EXERCISES` (zero hardcoded `24` or `7/9/3/2/3` strings!).
- [ ] Run `npm run test:schema && npm run test:tree && npm run typecheck && npm run build`.
- [ ] Commit: `feat: add Wave 2C lower-body exercises and dynamic directory counts (40 total)`.

---

### Task 7: Final Verification & Browser QA (All 3 Levels + Zoom + Mobile `375px`)

- [ ] **Step 1:** Run `npm run test:tree && npm run test:schema && npm run typecheck && npm run build` — verify exit `0`, separate lazy chunks for `intermediate-*.js` and `detailed-*.js`, `40` exercises across `6` modules, `51` muscle nodes (`12` Basic / `26` Intermediate / `38` Advanced clickable), `120` Clean Vector pose frames.
- [ ] **Step 2:** Browser QA on `http://127.0.0.1:4181`:
  1. `Basic → Intermediate → Advanced` transitions cleanly with zero layout shift on `Full` view.
  2. Test all 4 zoom pills (`Full`, `Upper`, `Core`, `Legs`) on both `Front` and `Back` at `1280×800` and **`375×812`** — confirm zero cropped SVG bleed over header/dock and comfortable hit targets on small muscles (`triceps-medial-head`, `serratus-anterior`, `infraspinatus`, `upper-traps`, `tibialis-anterior`).
  3. Spot-check 1 new exercise from each Wave 2 batch (`incline-dumbbell-press`, `cable-face-pull`, `side-plank`, `wall-tibialis-raise`, `bulgarian-split-squat`) — Clean Vector renders crisply, `PLATE QUEUED • CLEAN VECTOR LIVE` shows cleanly with 0 broken `<img>` / 404s, breadcrumbs walk full 3–4 level chain (`Home / Upper Back & Lats / Traps / Upper Traps`).
  4. Verify `/exercises` shows `All 40 Exercises` with accurate dynamic equipment counts and zero console errors.
- [ ] **Step 3:** Stop preview server, confirm clean `git status`, report final summary and branch options.

---

## Self-Review Checklist
- **Spec coverage (Section 10.1-F & 10.1-G):** `Advanced` map (38 clickable surface muscles), lazy-loaded `detailed.ts`, `Full | Upper | Core | Legs` zoom pills (`viewBox` crop + `overflow: hidden`), Wave 2 (+16 exercises filling gaps across all 3 batches), dynamic directory counts, and browser QA → all mapped to Tasks 1–7.
- **No placeholders:** All 18 new muscles, all 4 zoom `viewBox` rectangles, all 16 Wave 2 exercises (with slugs, equipment, difficulty, mechanic, force, and 48 `VectorPoseKey` names), and verification commands are explicitly specified.
- **Type & data consistency:** Reuses Sprint 10.1-B's `shared.ts`, `muscleAppearsOnLayer`, `resolveRoleMapForLayer`, `useMapLayer`, and `validateBodyMapLayer` directly with zero duplicate abstractions.
