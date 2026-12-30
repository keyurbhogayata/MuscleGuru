# Sprint 10.2-B: Wave 3 Movement Guides (+14 Clean-Vector-First) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add **14 biomechanically researched, Clean-Vector-first guides** (`40 → 54` live guides) spanning **Warm-Up**, **Stretches**, **Cardio**, **Yoga**, **Kettlebells**, **Smith Machine**, and **Resistance Band** so every single visible Category and Equipment filter pill has ≥ 2 live exercises — with zero wasted image-generation calls while the 6 existing pending WebP plates remain queued in the backlog.

**Architecture:** Place new entries in their existing anatomical module (`src/data/exercises/{chest,back,shoulders,core,legs}.ts`) so imports and `validate-data.mjs` stay zero-config. Put all **42 new Clean Vector SVG frames** (3 frames × 14 exercises) inside a dedicated `src/components/exercise/Wave3VectorPoseFrames.tsx` with an exhaustive `default: never` guard (matching `Wave2VectorPoseFrames.tsx`). Every Wave 3 entry ships with `anatomyImage.status: 'pending'` (zero 404 requests; `DrawingViewer` shows the existing queued notice while `Clean Vector` stays live) and authentic `timingMode` (`'hold'`, `'interval'`, or `'reps'`).

**Tech Stack:** React 19, TypeScript 5.9 (`strict`), Vite 7, existing `VectorPoseFrame` / `Wave2VectorPoseFrames` primitives, Node 24 validator & `node --test`.

**Prerequisite:** Complete Sprint `10.2-A` ([2026-12-30-sprint-10-2a-categories-equipment-filters.md](./2026-12-30-sprint-10-2a-categories-equipment-filters.md)) first.

---

## Wave 3 Roster (14 Guides → 54 Total)

| # | Exercise (`slug`) | File | `primaryMuscle` | `category` | `secondaryCategories` | `equipment` | `timingMode` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 41 | Cat-Cow (`cat-cow`) | `back.ts` | `lower-back` | `'warm-up'` | `['stretch', 'yoga']` | `'bodyweight'` | `'reps'` |
| 42 | World's Greatest Stretch (`worlds-greatest-stretch`) | `legs.ts` | `hip-flexors` | `'warm-up'` | `['stretch']` | `'bodyweight'` | `'hold'` |
| 43 | Band Pull-Apart (`band-pull-apart`) | `shoulders.ts` | `posterior-deltoid` | `'warm-up'` | `['strength']` | `'resistance-band'` | `'reps'` |
| 44 | Band Shoulder Pass-Through (`band-shoulder-pass-through`) | `shoulders.ts` | `shoulders` | `'stretch'` | `['warm-up']` | `'resistance-band'` | `'reps'` |
| 45 | Doorway Chest Stretch (`doorway-chest-stretch`) | `chest.ts` | `chest` | `'stretch'` | — | `'bodyweight'` | `'hold'` |
| 46 | Seated Hamstring Stretch (`seated-hamstring-stretch`) | `legs.ts` | `hamstrings` | `'stretch'` | `['recovery']` | `'bodyweight'` | `'hold'` |
| 47 | Jumping Jacks (`jumping-jacks`) | `legs.ts` | `calves` | `'cardio'` | `['warm-up']` | `'bodyweight'` | `'interval'` |
| 48 | Mountain Climbers (`mountain-climbers`) | `core.ts` | `core` | `'cardio'` | — | `'bodyweight'` | `'interval'` |
| 49 | Downward-Facing Dog (`downward-facing-dog`) | `legs.ts` | `hamstrings` | `'yoga'` | `['stretch']` | `'bodyweight'` | `'hold'` |
| 50 | Child's Pose (`childs-pose`) | `back.ts` | `lats` | `'yoga'` | `['stretch', 'recovery']` | `'bodyweight'` | `'hold'` |
| 51 | Kettlebell Goblet Squat (`kettlebell-goblet-squat`) | `legs.ts` | `quads` | `'strength'` | — | `'kettlebells'` | `'reps'` |
| 52 | Two-Hand Kettlebell Swing (`kettlebell-swing`) | `legs.ts` | `gluteus-maximus` | `'strength'` | `['cardio']` | `'kettlebells'` | `'reps'` |
| 53 | Smith Machine Squat (`smith-machine-squat`) | `legs.ts` | `quads` | `'strength'` | — | `'smith-machine'` | `'reps'` |
| 54 | Smith Machine Incline Press (`smith-machine-incline-press`) | `chest.ts` | `upper-chest` | `'strength'` | — | `'smith-machine'` | `'reps'` |

### Filter Coverage Verification (Deduplicated by `slug`)

- **Categories:** `All (54)` • `Strength (45)` • `Warm-Up (5)` • `Stretches (7)` • `Cardio (3)` • `Yoga (3)` • `⋯ More:` `Recovery (2)`, `Pilates (0)`, `Mobility (0)`.
- **Equipment:** `Bodyweight (23)` • `Dumbbells (14)` • `Barbell (3)` • `Cable (4)` • `Machine (4)` • `Kettlebells (2)` • `Smith Machine (2)` • `Resistance Band (2)` = **54 total**.

---

## Explicit Backlog (Do Not Execute Inside Sprint 10.2-B)

1. **6 Pending Wave 1/2 WebP Plates** (`status: 'pending'`, quota-gated — reset expected ~`11:51 UTC` / `17:21 IST` on `2026-12-30`):
   - `prone-y-raise.webp` (`back.ts`) — *retry: lower-trap V-triangle red; broad lats neutral cool gray.*
   - `cable-external-rotation.webp` (`back.ts`) — *retry: front-3/4 or side-front view so cable stays in front of torso.*
   - `dumbbell-rear-delt-fly.webp` (`shoulders.ts`)
   - `side-lying-hip-abduction.webp` (`legs.ts`)
   - `side-lying-adductor-lift.webp` (`legs.ts`)
   - `wall-tibialis-raise.webp` (`legs.ts`)
2. **14 New Wave 3 WebP Plates** (`status: 'pending'`): generate **2 at a time**, single-pass prompts on the locked `#FFFFFF` medical-textbook template, **only after** the 6 Wave 1/2 plates above are completed.
3. **`Joints` interactive focus map** — separate from Category/Equipment filters; parked until joint taxonomy and cues are finalized.
4. **`More (⋯)` future guides** — dedicated `Pilates`, `Mobility`, and primary `Recovery` entries.
5. **Clearer primary body shapes** in Clean Vector diagrams (user-supplied list) → **Section 10.3** (SEO prerender, `sitemap.xml`, `JSON-LD` `HowTo`, bookmarks, print sheets, calculators) → small UI text polish.

---

### Task 1: Add `Wave3VectorPoseKey` & `Wave3VectorPoseFrames.tsx` (42 Clean Vector Frames)

**Files:**
- Modify: `src/types/exercise.ts`
- Create: `src/components/exercise/Wave3VectorPoseFrames.tsx`
- Modify: `src/components/exercise/VectorPoseFrame.tsx`
- Modify: `scripts/validate-data.mjs`

- [ ] **Step 1: Add `Wave3VectorPoseKey` union (42 keys) to `src/types/exercise.ts`**

Add keys (3 per exercise: setup/start, mid/hold/peak, finish/switch/return):
- `catcow-neutral`, `catcow-cat`, `catcow-cow`
- `wgs-lunge`, `wgs-elbow`, `wgs-rotate`
- `bandpull-setup`, `bandpull-pull`, `bandpull-return`
- `bandpass-front`, `bandpass-overhead`, `bandpass-back`
- `doorchest-setup`, `doorchest-lean`, `doorchest-cue`
- `seatham-setup`, `seatham-hinge`, `seatham-cue`
- `jjack-start`, `jjack-open`, `jjack-land`
- `mclimber-plank`, `mclimber-drive`, `mclimber-switch`
- `downdog-table`, `downdog-press`, `downdog-align`
- `childpose-kneel`, `childpose-reach`, `childpose-breathe`
- `kbgoblet-setup`, `kbgoblet-bottom`, `kbgoblet-drive`
- `kbswing-hike`, `kbswing-snap`, `kbswing-float`
- `smithsq-setup`, `smithsq-bottom`, `smithsq-drive`
- `smithincl-setup`, `smithincl-bottom`, `smithincl-press`

Extend `VectorPoseKey` with `| Wave3VectorPoseKey`.

- [ ] **Step 2: Create `src/components/exercise/Wave3VectorPoseFrames.tsx` using shared drafting primitives**

- Reuse exact `viewBox="0 0 280 210"`, `.vector-pose-svg` class, and dark-mode-safe stroke/fill palette hexes already handled by `src/index.css` so dark mode works automatically with zero extra CSS edits!
- Include clear primary head circle + torso/hip orientation cues on every floor/bench/mat pose (Cat-Cow, World's Greatest Stretch, Seated Hamstring Stretch, Downward Dog, Child's Pose, Mountain Climbers) so body orientation is unmistakable on first glance.
- End the switch with:
  ```tsx
  default: {
    const _exhaustive: never = poseKey;
    return _exhaustive;
  }
  ```

- [ ] **Step 3: Wire `Wave3VectorPoseFrames` into `VectorPoseFrame.tsx` and `scripts/validate-data.mjs`**

Add `Wave3VectorPoseFrames.tsx` to `poseFrameSrc` array inside `scripts/validate-data.mjs` so missing keys fail CI/validation immediately.

- [ ] **Step 4: Run `npm run typecheck`**

Expected: exit 0.

- [ ] **Step 5: Commit**

```bash
git add src/types/exercise.ts src/components/exercise/Wave3VectorPoseFrames.tsx src/components/exercise/VectorPoseFrame.tsx scripts/validate-data.mjs
git commit -m "feat(vector): add 42 Clean Vector pose frames for Wave 3 guides"
```

---

### Task 2: Research & Author Non-Strength Guides (10 Guides: Warm-Up, Stretches, Cardio, Yoga)

**Files:**
- Modify: `src/data/exercises/chest.ts` (`doorway-chest-stretch`)
- Modify: `src/data/exercises/back.ts` (`cat-cow`, `childs-pose`)
- Modify: `src/data/exercises/shoulders.ts` (`band-pull-apart`, `band-shoulder-pass-through`)
- Modify: `src/data/exercises/core.ts` (`mountain-climbers`)
- Modify: `src/data/exercises/legs.ts` (`worlds-greatest-stretch`, `seated-hamstring-stretch`, `jumping-jacks`, `downward-facing-dog`)

- [ ] **Step 1: Verify ≥ 2 live HTTPS sources per guide**

Research against authoritative sources (ACE Exercise Library, ACSM, ExRx.net, PubMed/NCBI, Cleveland Clinic / Harvard Health / NHS for stretches & yoga) and verify HTTP 200 or NCBI `esummary` before writing `sources[]`.

- [ ] **Step 2: Add all 10 entries with accurate anatomy, `timingMode`, and `status: 'pending'` plates**

Ensure:
- `activations` percentages are integers summing to `100` with a `primary` entry matching `primaryMuscle` (or its descendants).
- Hold entries (`worlds-greatest-stretch`, `doorway-chest-stretch`, `seated-hamstring-stretch`, `downward-facing-dog`, `childs-pose`) define `timingMode: 'hold'` + `holdProfile` (and a time-based `starterPrescription`, e.g. `'2–3 × 30 sec hold / side'`).
- Interval entries (`jumping-jacks`, `mountain-climbers`) define `timingMode: 'interval'` + `intervalProfile` (e.g. `{ workSeconds: 30, restSeconds: 15, roundsLabel: '3–4 rounds' }`).
- Zero duplicate entries: `cat-cow`, `worlds-greatest-stretch`, `band-pull-apart`, `band-shoulder-pass-through`, `jumping-jacks`, `downward-facing-dog`, and `childs-pose` use `secondaryCategories` so one canonical guide shows up under every relevant filter.
- `anatomyImage` uses `/illustrations/<slug>.webp` and `status: 'pending'`.

- [ ] **Step 3: Validate**

Run: `npm run test:schema && npm run typecheck`
Expected: `PASSED (50 exercises ..., 34 ready plates = 1190 KB, 16 queued pending)`.

- [ ] **Step 4: Commit**

```bash
git add src/data/exercises/chest.ts src/data/exercises/back.ts src/data/exercises/shoulders.ts src/data/exercises/core.ts src/data/exercises/legs.ts
git commit -m "feat(data): add 10 researched warm-up, stretch, cardio, and yoga guides"
```

---

### Task 3: Research & Author Kettlebells & Smith Machine Guides (4 Guides)

**Files:**
- Modify: `src/data/exercises/chest.ts` (`smith-machine-incline-press`)
- Modify: `src/data/exercises/legs.ts` (`kettlebell-goblet-squat`, `kettlebell-swing`, `smith-machine-squat`)

- [ ] **Step 1: Verify ≥ 2 live HTTPS sources per guide**

Confirm accurate biomechanics:
- `kettlebell-goblet-squat`: anterior load counterbalance, upright torso, knees tracking toes.
- `kettlebell-swing`: hard-style hip hinge (not squat), explosive hip snap, neutral lumbar spine, `secondaryCategories: ['cardio']`.
- `smith-machine-squat`: fixed vertical bar path, slightly forward foot placement for comfortable knee/hip stacking, safety hook lock/unlock cue.
- `smith-machine-incline-press`: 30–45° bench alignment under fixed bar path, scapular retraction, safety catch height.

- [ ] **Step 2: Author all 4 entries with `anatomyImage.status: 'pending'` and cross-link `relatedSlugs`**

- [ ] **Step 3: Update dynamic copy checks & validate**

Run: `npm run test:schema && npm run test:tree && npm run typecheck && npm run build`
Expected:
- `test:schema`: `PASSED (54 exercises across 6 modules, 51 muscles, ..., 34 ready plates = 1190 KB, 20 queued pending)`.
- `test:tree`: all tests pass.
- `typecheck` & `build`: exit 0.

- [ ] **Step 4: Live browser QA (Light + Dark mode, Desktop + 375px Mobile)**

Spot-check:
- Every primary Category pill (`Warm-Up`, `Stretches`, `Cardio`, `Yoga`) and every Equipment option (`Kettlebells`, `Smith Machine`, `Resistance Band`) returns ≥ 2 guides.
- Open one `'hold'` guide (*World's Greatest Stretch* or *Doorway Chest Stretch*), one `'interval'` guide (*Jumping Jacks*), one `'kettlebells'` guide (*Kettlebell Swing*), and one `'smith-machine'` guide (*Smith Machine Squat*): verify `TempoTimeline` mode, multi-category badges, Clean Vector frames in Light + Dark mode, and clean queued notice on `Detailed Anatomy`.
- Confirm 0 console errors and 0 HTTP 404s.

- [ ] **Step 5: Commit**

```bash
git add src/data/exercises/chest.ts src/data/exercises/legs.ts
git commit -m "feat(data): add kettlebell and smith machine Wave 3 guides (54 total)"
```
