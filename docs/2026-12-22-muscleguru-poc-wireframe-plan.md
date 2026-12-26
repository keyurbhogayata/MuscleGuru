# MuscleGuru — POC, Wireframe & Architecture Plan

**Date:** 2026-12-22
**Status:** Approved for Clickable Low-Fi Wireframe (No React/Vite app code created yet)
**Stack:** React + Vite + Tailwind CSS (100% static, \$0/month hosting, no accounts, no videos)
**v1 Target:** 24 staple exercises (12 muscle groups × 2 exercises each)

---

## 1. Goals & Non-Goals

### Goals
- Build a **free-forever, public, no-login** exercise reference website inspired by MuscleWiki's clarity.
- Replace videos with **clear visual drawings + lightweight graphs** so pages load instantaneously, work offline-friendly on slow connections, and cost \$0 to serve.
- Provide a **Clean Vector ⇄ Detailed Anatomy** drawing toggle on every exercise page so users can pick the visual style they understand fastest.
- Deliver **researched, biomechanically accurate form guidance** on every exercise: overview description, step-by-step *How to Do It*, *How to Keep Proper Form*, and *Common Mistakes & Fixes*.
- Validate layout, usability, and visual style via **wireframes and a small 3-exercise POC** before building out all 24 exercises.

### Explicit Non-Goals (Out of Scope for POC / v1)
- No accounts, authentication, backend API, or database.
- No videos, GIFs, or third-party video embeds.
- No workout builder, routine generator, calorie/macro/1RM calculators, or multi-language translation in v1 (saved for later phases).
- No `Male`/`Female` or `Standard`/`Advanced`/`Joints` multi-layer body maps in v1 (single clear, inclusive anatomical silhouette first; extensible in schema).
- No premature SEO infrastructure (SSG/SSR migration happens after v1 UX validation — URLs and page structure are already designed to be SEO-ready).

---

## 2. Information Architecture & User Flow

### Routes (Clean, SEO-Friendly Slugs)
| Route | Purpose |
| --- | --- |
| `/` | Interactive Front/Back Muscle Map, quick search, equipment shortcuts, and featured starter guides |
| `/exercises` | Browse-all directory of all 24 exercises with search, muscle, equipment, and difficulty filters |
| `/muscles/:muscleId` | Focused view for one muscle group showing its 2 staple exercises (with equipment/difficulty filter pills) |
| `/exercises/:slug` | Complete Exercise Guide page: dual-mode drawing viewer, activation graphs, tempo bar, form cues, and mistakes |
| `/about` | Brief mission note, how form cues are researched, illustrative-chart disclaimer, and "free forever / no accounts" notice |

```mermaid
flowchart TD
    Home["/ Home (Interactive Muscle Map)"]
    Search["Global Search Modal (Ctrl+K or /)"]
    Muscle["/muscles/:muscleId (Muscle Exercise List)"]
    All["/exercises (Browse All + Filters)"]
    Detail["/exercises/:slug (Exercise Guide)"]
    About["/about (Methodology & Disclaimer)"]

    Home -->|"Tap/click muscle region"| Muscle
    Home -->|"Open search"| Search
    Home -->|"Browse all exercises"| All
    Home -->|"Footer link"| About
    Search -->|"Select exercise"| Detail
    Search -->|"Select muscle group"| Muscle
    Muscle -->|"Click exercise card"| Detail
    All -->|"Click exercise card"| Detail
    Detail -->|"Click primary/secondary muscle tag"| Muscle
    Detail -->|"Click related exercise"| Detail
```

---

## 3. Low-Fidelity Wireframes

### 3.1 Screen 1 — Home / Interactive Muscle Map (`/`)

**Desktop (≥ 1024px) — Max-Screen Diagram Layout (Intro in First-Visit Popup):**
```text
+-----------------------------------------------------------------------------+
| [Logo] MuscleGuru          [ Search exercises or muscles... (/) ]   [All]   |
+-----------------------------------------------------------------------------+
|       [ Front | Back ]   (All)(BW)(DB)(Barbell)(Cable)(Machine)   [? Info]  |
|                                                                             |
|                                 +-------+                                   |
|                                 | ( O ) |                                   |
|                                 |/|-+-|\|                                   |
|                                 | |[=]| |   <- fills max viewport height    |
|                                 | | | | |      (~calc(100vh - 190px))       |
|                                 | |/ \| |                                   |
|                                 | |   | |                                   |
|                                 +-------+                                   |
|                                                                             |
|  [ Chest (Pectoralis Major) • 2 exercises          [ Open Chest -> ] ]      |
|  [ Quick jump: 12 muscle list v ]                                           |
+-----------------------------------------------------------------------------+
| MuscleGuru • Free public exercise guide • No accounts • [About / Sources]   |
+-----------------------------------------------------------------------------+
```

**First-Visit Welcome Popup (shown once automatically, persisted in `localStorage`, re-openable via `[? Info]`):**
```text
            +---------------------------------------------------+
            |  Free forever • No login • No videos         [X]  |
            |                                                   |
            |  Tap a muscle. Learn the exact form.              |
            |  Interactive anatomy guides with step-by-step     |
            |  pose diagrams, activation charts, and            |
            |  researched coaching cues.                        |
            |                                                   |
            |  1. Click any muscle on the Front or Back map     |
            |  2. Switch Clean Vector <-> Detailed Anatomy      |
            |  3. Follow setup, bracing, breathing & fixes      |
            |                                                   |
            |              [ Start Exploring Map -> ]           |
            +---------------------------------------------------+
```

**Key UX Decisions on Home:**
- **Maximized centerpiece**: No intro text sits above the map — the headline, mission line, and 3-step guide move into the dismissible **First-Visit Welcome Popup** (with a subtle `[? Info]` button to reopen anytime).
- **Compact single-row toolbar**: Only `Front / Back`, equipment filter pills, and `[? Info]` sit above the diagram so the SVG fills nearly the entire screen height.
- **Dimmed zero-match regions**: Filtering by equipment visually dims muscle groups with `0` matching exercises while keeping active targets crisp.
- **Uncluttered bottom dock**: Shows the live hovered/selected muscle preview strip and a collapsible `Quick jump: 12 muscle list` drawer so keyboard/mobile users have one-tap fallback without shrinking the map.

**Mobile (< 768px):**
```text
+-----------------------------------+
| [Logo] MuscleGuru     [Search] [=]|
+-----------------------------------+
| [Front|Back] [? Info]             |
| (All) (BW) (DB) (Barbell) ... ->  |
|                                   |
|  +-----------------------------+  |
|  |         (  O  )             |  |
|  |        /|--+--|\            |  |
|  |       / | [==] | \          |  |
|  |         | /  \ |            |  |
|  |         |/    \|            |  |
|  +-----------------------------+  |
|                                   |
|  Chest • 2 exercises   [Open ->]  |
|  [ Quick jump: 12 muscles v ]     |
+-----------------------------------+
```

---

### 3.2 Screen 2 — Muscle Exercise List (`/muscles/:muscleId`)

```text
+-----------------------------------------------------------------------------+
| [Logo] MuscleGuru          [ Search exercises or muscles... (/) ]   [All]   |
+-----------------------------------------------------------------------------+
| <- Back to Muscle Map     Home / Muscles / Chest                            |
|                                                                             |
| +-------------------------------------------------------------------------+ |
| | [Mini SVG]  CHEST  (Pectoralis Major)                                   | |
| |             Horizontal pushing muscles that move the arms forward and   | |
| |             across the chest.                                           | |
| +-------------------------------------------------------------------------+ |
|                                                                             |
| Equipment:  (All)  (Bodyweight)  (Dumbbells)  (Barbell)  (Cable)  (Machine) |
| Difficulty: (All)  (Beginner)  (Intermediate)                               |
|                                                                             |
| Showing 2 of 2 exercises                                                    |
|                                                                             |
| +----------------------------------+   +----------------------------------+ |
| | [Clean Vector Mini Pose Preview] |   | [Clean Vector Mini Pose Preview] | |
| |                                  |   |                                  | |
| | Push-Up                          |   | Barbell Bench Press              | |
| | [Beginner] [Bodyweight] [Push]   |   | [Intermediate] [Barbell] [Push]  | |
| |                                  |   |                                  | |
| | Primary: Chest                   |   | Primary: Chest                   | |
| | Also: Triceps, Front Delts       |   | Also: Triceps, Front Delts       | |
| |                                  |   |                                  | |
| |              [ Open Guide -> ]   |   |              [ Open Guide -> ]   | |
| +----------------------------------+   +----------------------------------+ |
|                                                                             |
| (Empty-filter state example, e.g., Chest + Machine):                        |
| +-------------------------------------------------------------------------+ |
| | No Chest exercises match "Machine" in the v1 starter set (24 exercises).| |
| | More variations are planned next.              [ Clear Filters ]        | |
| +-------------------------------------------------------------------------+ |
+-----------------------------------------------------------------------------+
```

**Design Note for `/exercises` (Browse All):** Uses the exact same filter bar and card grid component, adding a **Muscle Group** filter dropdown/chip row so users can cross-filter all 24 exercises at once.

---

### 3.3 Screen 3 — Exercise Guide Detail Page (`/exercises/:slug`)

This is the centerpiece screen replacing video demos with drawings, graphs, and researched coaching cues.

**Desktop (≥ 1024px):**
```text
+-----------------------------------------------------------------------------+
| [Logo] MuscleGuru          [ Search exercises or muscles... (/) ]   [All]   |
+-----------------------------------------------------------------------------+
| Home / Chest / Barbell Bench Press                                          |
|                                                                             |
| Barbell Bench Press                              [Beginner/Int.] [Compound] |
| A horizontal barbell press that builds chest, front shoulder, and tricep    |
| strength through a controlled lower-and-press path.                         |
|                                                                             |
| +-------------------------------------------+  +--------------------------+ |
| |  DRAWING VIEWER                           |  | AT-A-GLANCE SNAPSHOT     | |
| |  [ Clean Vector ]  [ Detailed Anatomy ]   |  |                          | |
| |                                           |  | Equipment:   Barbell     | |
| |  +-------------------------------------+  |  | Mechanic:    Compound    | |
| |  | Frame 1: Setup  Frame 2: Bottom     |  |  | Force:       Push        | |
| |  |   (unrack)        (touch mid-chest) |  |  | Grip:        Overhand    | |
| |  |   -> bar path      <-- 45° elbow    |  |  | Difficulty:  Intermed.   | |
| |  |                                     |  |  | Starter:     3 x 6-10    | |
| |  | Frame 3: Press  Frame 4: Lockout    |  |  +--------------------------+ |
| |  |   ^ bar arcs back  (over shoulders) |  |                               |
| |  +-------------------------------------+  |  +--------------------------+ |
| |  Caption: Toggle between geometric vector |  | TARGETED MUSCLES         | |
| |  pose cues & shaded anatomical artwork.   |  | [Mini Front / Back SVG]  | |
| |  (Vector view shows joint angles & path)  |  | ■ Primary    Chest       | |
| |                                           |  | ■ Secondary  Triceps,    | |
| |  <- Step 1 of 4  [1] [2] [3] [4]  Step -> |  |              Front Delts | |
| +-------------------------------------------+  | ■ Stabilizer Core, Lats  | |
|                                                +--------------------------+ |
| +-------------------------------------------+  +--------------------------+ |
| | MUSCLE ACTIVATION (Illustrative Guide)    |  | TEMPO & BREATHING        | |
| | Chest (Primary)     ████████████  ~60%    |  | [3s Down][1s][1s Up][0s] | |
| | Triceps (Secondary) ████          ~20%    |  |  Inhale   Hold  Exhale   | |
| | Front Delts         ███           ~15%    |  |                          | |
| | Core/Lats (Stab.)   █              ~5%    |  | Rhythm: Controlled lower | |
| | *Relative estimate for learning, not EMG* |  | explosive, smooth press. | |
| +-------------------------------------------+  +--------------------------+ |
|                                                                             |
| +-------------------------------------------------------------------------+ |
| | 1. HOW TO DO IT (Step-by-Step)                                          | |
| |  (1) Setup: Lie flat, eyes under the bar, feet planted firmly...        | |
| |  (2) Unrack: Brace core, retract shoulder blades, press to start...     | |
| |  (3) Lower: Pull bar toward lower-mid chest with elbows ~45-60°...      | |
| |  (4) Press: Drive feet down, press slightly back over shoulders...      | |
| +-------------------------------------------------------------------------+ |
|                                                                             |
| +-------------------------------------------------------------------------+ |
| | 2. HOW TO KEEP PROPER FORM (Checklist)                                  | |
| |  [Alignment] Shoulder blades pinched down and back ("back pockets")     | |
| |  [Grip]      Wrists stacked straight over forearms, thumbs wrapped      | |
| |  [Bracing]   Light natural arch, glutes stay glued to the bench         | |
| |  [Breathing] Inhale before lowering; exhale past the sticking point     | |
| |  [ROM]       Lightly touch chest without bouncing; full controlled press| |
| +-------------------------------------------------------------------------+ |
|                                                                             |
| +------------------------------------+  +---------------------------------+ |
| | 3. COMMON MISTAKES & FIXES         |  | SAFETY & MODIFICATIONS          | |
| |  ✕ Flaring elbows to 90°           |  | • Easier: Dumbbell Bench Press  | |
| |    -> Fix: Tuck elbows ~45-60°     |  |           or Incline Push-Up    | |
| |  ✕ Bouncing bar off the chest      |  | • Spotter / safety pins tip     | |
| |    -> Fix: Brief 1s controlled pause| | • Stop if sharp shoulder pain   | |
| |  ✕ Hips lifting off the bench      |  |                                 | |
| |    -> Fix: Drive heels down, lock  |  | Sources / References:           | |
| |  ✕ Wrists bending backward         |  | • NSCA / ACSM / ExRx links      | |
| +------------------------------------+  +---------------------------------+ |
|                                                                             |
| Related Exercises: [ Push-Up ]  [ Dumbbell Overhead Press ]  [ Triceps -> ] |
+-----------------------------------------------------------------------------+
```

**Drawing Viewer Behavior (Both Modes):**
1. **`Clean Vector` mode (default on first visit — tiny, instant SVG):**
   - Displays 2–4 sequential geometric mannequin pose frames (`Setup → Descent/Mid → Peak → Finish`), toggleable side-by-side grid or single stepped frame on mobile.
   - Overlays consistent visual annotations: **motion path arrow** (solid accent), **key angle arc** (e.g., `45°` elbow angle, `90°` knee bend), **joint pivot dot**, and **alignment guide line** (e.g., straight neutral spine dashed line).
2. **`Detailed Anatomy` mode (static illustrated artwork):**
   - Swaps cleanly to a high-resolution static WebP anatomical illustration (matching the exact pose angle & frame count) highlighting stretched/contracted muscle fibers.
   - Shows a clear legend strip matching the same Primary / Secondary / Stabilizer colors used across the entire site.
   - Persists the user's preferred drawing mode in `localStorage` so switching once applies to every exercise they open (still zero account required!).
   - Fallback safety: if an illustration fails to load or isn't added yet during POC, shows an explicit styled fallback notice and keeps `Clean Vector` usable.

**Mobile (< 768px) stacking order on Exercise Detail:**
1. Breadcrumb + Title + Difficulty/Compound badges + 1-line description
2. **Drawing Viewer** (`Clean Vector ⇄ Detailed Anatomy` toggle + swipeable/tappable step selector `[1][2][3][4]`)
3. **At-a-Glance Snapshot** (compact 2×3 chip grid)
4. **Targeted Muscles** (mini front/back SVG + legend)
5. **Muscle Activation Bar Chart** + **Tempo & Breathing Timeline**
6. **How to Do It** → **How to Keep Proper Form** → **Common Mistakes & Fixes** → **Safety & References** → **Related Exercises**

---

### 3.4 Screen 4 — Global Search Overlay (`/` or `Ctrl+K`)

```text
+-------------------------------------------------------+
| [🔍] Search exercise, muscle, or equipment...   [Esc] |
+-------------------------------------------------------+
| MUSCLES                                               |
|  • Chest (2 exercises)                                |
|  • Upper Back & Lats (2 exercises)                    |
|                                                       |
| EXERCISES                                             |
|  • Barbell Bench Press    [Chest • Barbell]           |
|  • Push-Up                [Chest • Bodyweight]        |
|  • Dumbbell Bicep Curl    [Biceps • Dumbbells]        |
|                                                       |
| ↑↓ Navigate   ↵ Open   Esc Close                      |
+-------------------------------------------------------+
```

---

## 4. Visual System & Drawing Guidelines

### Color Tokens (High-Contrast, Clean Editorial Light + Optional Dark Later)
For the POC, start with **one crisp light editorial theme** (best legibility for anatomical drawings, line art, and printable gym sheets — dark mode can be layered via CSS tokens in Phase 2).
- **Canvas / Surface:** Warm off-white `#F8F9FA` background, pure white `#FFFFFF` cards, hairline `#E5E7EB` borders.
- **Primary Text:** Deep slate `#0F172A` (headings/body), muted `#475569` (labels/captions).
- **Semantic Muscle Activation Colors (colorblind-aware pairing with shapes/labels):**
  - **Primary mover:** Vermilion Red `#DC2626` (high salience, classic anatomy plate feel)
  - **Secondary mover:** Amber Orange `#D97706`
  - **Stabilizer:** Slate Blue `#2563EB`
  - **Inactive muscle region:** Cool Gray `#CBD5E1` (hover `#94A3B8`)
- **Vector Annotation Colors:** Motion arrow `#0D9488` (teal), angle arc `#7C3AED` (indigo-violet), neutral alignment guide `#64748B` (dashed).
- **Note:** Always pair muscle colors with text labels (`Primary`, `Secondary`, `Stabilizer`) or bar length so meaning never depends on color alone.

### Typography
- Clean geometric/humanist sans (`Inter` or system UI stack for zero external font latency) + tabular numerals (`tabular-nums`) for angles, percentages, sets × reps, and tempo seconds.

### Asset Specs (Ensuring Consistency Across All 24 Exercises)
| Asset Type | Format | Spec & Consistency Rules |
| --- | --- | --- |
| Body Map (`Front` + `Back`) | Hand-tuned React SVG | Fixed `viewBox="0 0 320 620"`, 12 named `<g data-muscle="id">` interactive regions, identical stroke weight `1.5px`, keyboard focusable (`tabIndex=0`, `role="button"`, `aria-label`). |
| Clean Vector Pose Diagrams | Modular React SVG components (or JSON-driven pose specs) | Fixed `viewBox="0 0 280 220"` per frame, consistent articulated mannequin proportions (head radius, torso/limb lengths), 2–4 frames per exercise (`setup`, `eccentric`, `peak`, `lockout`), shared `<Arrow />`, `<AngleArc />`, `<GuideLine />` primitives. |
| Detailed Anatomical Illustrations | Static raster images (`.webp`, `≤ 120–180 KB` each) | Generated once with a **locked style prompt template** (clean medical-textbook ink + colored muscle wash on neutral `#FFFFFF` background, consistent side/front/3⁄4 camera angle matching the Vector frames, NO embedded text labels inside the image so UI labels stay sharp and editable!). Displayed in a matching aspect ratio container (`4:3` or `16:10`). |

---

## 5. Architecture & Data Model (Future-SEO Friendly)

```mermaid
flowchart LR
    Data["src/data/ (muscles.ts, exercises.ts)"]
    Assets["public/illustrations/<slug>.webp"]
    SVGs["src/components/diagrams/ (BodyMap + VectorPoses)"]
    UI["React + Vite + Tailwind Components"]
    Store["localStorage (drawingMode pref only)"]
    Host["Static Host ($0): Cloudflare Pages / GitHub Pages / Netlify"]

    Data --> UI
    Assets --> UI
    SVGs --> UI
    Store <--> UI
    UI -->|"vite build -> dist/"| Host
```

### Planned Project Layout
```text
MuscleGuru/
├── docs/
│   └── 2026-12-22-muscleguru-poc-wireframe-plan.md   # This document
├── public/
│   └── illustrations/                                # Static detailed anatomy .webp plates
│       ├── push-up.webp
│       ├── barbell-bench-press.webp
│       └── ... (24 total in v1)
├── src/
│   ├── data/
│   │   ├── muscles.ts                                # 12 muscle group definitions + descriptions
│   │   ├── exercises.ts                              # Index importing per-group exercise JSON/TS
│   │   └── exercises/                                # Split cleanly by region (easy to expand to 100+)
│   │       ├── chest.ts
│   │       ├── back.ts
│   │       ├── shoulders.ts
│   │       ├── arms.ts
│   │       ├── core.ts
│   │       └── legs.ts
│   ├── types/
│   │   └── exercise.ts                               # Strong TypeScript schema
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── SearchModal.tsx
│   │   ├── body-map/
│   │   │   ├── BodyMapSvg.tsx                        # Interactive Front/Back SVG
│   │   │   ├── BodyMapControls.tsx                   # Front/Back + Reset + Muscle chips
│   │   │   └── MusclePreviewCard.tsx                 # Hover/selected summary panel
│   │   ├── exercise/
│   │   │   ├── ExerciseCard.tsx
│   │   │   ├── DrawingViewer.tsx                     # Clean Vector <-> Detailed Anatomy toggle
│   │   │   ├── VectorPoseFrame.tsx                   # Shared pose primitives (arrows, angles, guides)
│   │   │   ├── ActivationBarChart.tsx                # Horizontal bar chart (pure Tailwind/SVG)
│   │   │   ├── TempoTimeline.tsx                     # Eccentric / Pause / Concentric / Rest bar
│   │   │   ├── MiniMuscleMap.tsx                     # Highlighted primary/secondary/stabilizer map
│   │   │   ├── FormGuideSections.tsx                 # Steps, checklist, mistakes, safety, sources
│   │   │   └── FilterBar.tsx                         # Equipment + Difficulty + Muscle pills
│   │   └── pages/
│   │       ├── HomePage.tsx
│   │       ├── ExercisesDirectoryPage.tsx
│   │       ├── MuscleDetailPage.tsx
│   │       ├── ExerciseDetailPage.tsx
│   │       └── AboutPage.tsx
│   ├── hooks/
│   │   └── useDrawingMode.ts                         # localStorage-backed vector/anatomy toggle
│   ├── App.tsx                                       # React Router routes
│   ├── index.css                                     # Tailwind v4 tokens & print/motion defaults
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Core TypeScript Schema (`src/types/exercise.ts`)
```ts
export type MuscleId =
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

export type MapLayer = 'standard' | 'detailed' | 'joints';
export type ExerciseCategory = 'strength' | 'stretch' | 'mobility' | 'cardio' | 'yoga-pilates' | 'recovery';
export type Equipment = 'bodyweight' | 'dumbbells' | 'barbell' | 'cable' | 'machine';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type Mechanic = 'compound' | 'isolation';
export type ForceType = 'push' | 'pull' | 'hinge' | 'squat' | 'carry' | 'isometric';

// Note: Future sprints will add `parentMuscleId?: string` and `mapLayer: MapLayer`
// to muscle definitions so smaller sub-muscles (e.g., Traps, Soleus) roll up cleanly
// into the 12 Standard v1 groups without breaking existing `/muscles/:muscleId` links.

export interface MuscleActivation {
  muscleId: MuscleId;
  label: string;              // e.g. "Chest (Pectoralis Major)"
  role: 'primary' | 'secondary' | 'stabilizer';
  percentEstimate: number;    // Illustrative only; sums to 100 across list
}

export interface VectorFrameSpec {
  id: string;
  phaseLabel: string;         // e.g. "1. Setup", "2. Bottom"
  cueCaption: string;         // Short 1-line cue shown under frame
  svgComponentKey: string;    // Maps to a typed SVG pose component
}

export interface ExerciseFormGuide {
  summary: string;            // 1–2 sentence overview
  steps: { title: string; instruction: string }[];
  properFormChecklist: { category: 'Alignment' | 'Grip' | 'Stance' | 'Bracing' | 'Breathing' | 'ROM'; cue: string }[];
  commonMistakes: { mistake: string; whyItMatters: string; fix: string }[];
  safetyNotes: string[];
  easierVariant: string;
  harderVariant?: string;
}

export interface Exercise {
  slug: string;               // URL slug, e.g. "barbell-bench-press"
  name: string;
  altNames: string[];
  category: ExerciseCategory; // Default: "strength" for all 24 v1 staples
  primaryMuscle: MuscleId;
  bodyViews: ('front' | 'back')[];
  equipment: Equipment;
  difficulty: Difficulty;
  mechanic: Mechanic;
  force: ForceType;
  grip: string;
  starterPrescription: string; // e.g. "3 × 8–12 reps"
  tempo: { eccentric: number; bottomPause: number; concentric: number; topPause: number };
  breathing: string;           // e.g. "Inhale down, exhale up"
  activations: MuscleActivation[];
  vectorFrames: VectorFrameSpec[];
  anatomyImage: {
    src: string;               // "/illustrations/barbell-bench-press.webp"
    alt: string;
    aspectRatio: '4/3' | '16/10';
  };
  formGuide: ExerciseFormGuide;
  relatedSlugs: string[];
  sources: { title: string; url: string }[];
  reviewedAt: string;          // ISO date of form-research pass
}
```

### Why This Stays SEO-Ready Later (Without Overbuilding Now)
1. **Clean canonical URLs** (`/muscles/chest`, `/exercises/barbell-bench-press`) instead of opaque query IDs.
2. **One data source (`src/data/`)**: Later we can plug in **static prerendering** (e.g., `vite-react-ssg` or a small build-time prerender script generating `/exercises/<slug>/index.html`), dynamic `<title>`/`<meta description>`/OpenGraph tags, `sitemap.xml`, and `JSON-LD` `HowTo` markup without restructuring pages or components.
3. **Zero client-side auth/blocking**: Crawlers and users immediately see real semantic headings (`<h1>`, `<ol>`, `<ul>`).

---

## 6. Complete v1 Roster — 24 Staple Exercises (12 Muscle Groups × 2)

Every equipment filter in v1 (`Bodyweight`, `Dumbbells`, `Barbell`, `Cable`, `Machine`) has at least 2 exercises — zero dead filters.

| # | Muscle Group (`MuscleId`) | Exercise | Equipment | Difficulty | Mechanic | Force | POC Batch |
| - | --- | --- | --- | --- | --- | --- | --- |
| 1 | Chest (`chest`) | Push-Up | Bodyweight | Beginner | Compound | Push | **POC Slice (1/3)** |
| 2 | Chest (`chest`) | Barbell Bench Press | Barbell | Intermediate | Compound | Push | Batch 1 |
| 3 | Upper Back & Lats (`upper-back-lats`) | One-Arm Dumbbell Row | Dumbbells | Beginner | Compound | Pull | **POC Slice (2/3)** |
| 4 | Upper Back & Lats (`upper-back-lats`) | Lat Pulldown | Cable | Beginner | Compound | Pull | Batch 1 |
| 5 | Lower Back (`lower-back`) | Bird-Dog | Bodyweight | Beginner | Isolation | Isometric | Batch 3 |
| 6 | Lower Back (`lower-back`) | 45° Back Extension | Machine | Beginner | Compound | Hinge | Batch 3 |
| 7 | Shoulders (`shoulders`) | Dumbbell Overhead Press | Dumbbells | Beginner | Compound | Push | Batch 1 |
| 8 | Shoulders (`shoulders`) | Dumbbell Lateral Raise | Dumbbells | Beginner | Isolation | Push | Batch 1 |
| 9 | Biceps (`biceps`) | Dumbbell Bicep Curl | Dumbbells | Beginner | Isolation | Pull | Batch 2 |
| 10 | Biceps (`biceps`) | Hammer Curl | Dumbbells | Beginner | Isolation | Pull | Batch 2 |
| 11 | Triceps (`triceps`) | Cable Tricep Pushdown | Cable | Beginner | Isolation | Push | Batch 2 |
| 12 | Triceps (`triceps`) | Overhead Dumbbell Tricep Extension | Dumbbells | Beginner | Isolation | Push | Batch 2 |
| 13 | Forearms (`forearms`) | Dead Hang | Bodyweight | Beginner | Isolation | Isometric | Batch 2 |
| 14 | Forearms (`forearms`) | Dumbbell Wrist Curl | Dumbbells | Beginner | Isolation | Pull | Batch 2 |
| 15 | Core (`core`) | Plank | Bodyweight | Beginner | Isolation | Isometric | Batch 2 |
| 16 | Core (`core`) | Dead Bug | Bodyweight | Beginner | Isolation | Isometric | Batch 1 |
| 17 | Glutes (`glutes`) | Glute Bridge | Bodyweight | Beginner | Compound | Hinge | Batch 3 |
| 18 | Glutes (`glutes`) | Barbell Hip Thrust | Barbell | Intermediate | Compound | Hinge | Batch 3 |
| 19 | Quads (`quads`) | Barbell Back Squat | Barbell | Intermediate | Compound | Squat | **POC Slice (3/3)** |
| 20 | Quads (`quads`) | Dumbbell Reverse Lunge | Dumbbells | Beginner | Compound | Squat | Batch 3 |
| 21 | Hamstrings (`hamstrings`) | Dumbbell Romanian Deadlift | Dumbbells | Intermediate | Compound | Hinge | Batch 3 |
| 22 | Hamstrings (`hamstrings`) | Lying Leg Curl | Machine | Beginner | Isolation | Pull | Batch 3 |
| 23 | Calves (`calves`) | Standing Calf Raise | Bodyweight | Beginner | Isolation | Push | Batch 1 |
| 24 | Calves (`calves`) | Seated Calf Raise | Machine | Beginner | Isolation | Push | Batch 1 |

**Equipment balance check:** Bodyweight (7) • Dumbbells (9) • Barbell (3) • Cable (2) • Machine (3) = **24 total**.

*(Note: Pull-Up, Incline Dumbbell Press, Face Pull, Bulgarian Split Squat, and Goblet Squat are top candidates for the next wave when scaling 24 → 48 exercises.)*

---

## 7. Form-Research Protocol (How We Guarantee Accurate Guidance)

Before writing each exercise's content entry in `src/data/exercises/`, research and verify against at least **2 authoritative sources** (such as NSCA Exercise Technique guidelines, ACSM, ACE Fitness Library, ExRx.net, or Stronger By Science guides):
1. **Anatomical target confirmation**: Confirm Primary, Secondary, and Stabilizer muscles (and note clearly that `%` activation bars are *illustrative learning estimates*, not lab EMG readings).
2. **Setup & joint-stacking cues**: Exact grip width/orientation, stance width, foot pressure points, spinal position (neutral vs. natural arch), and scapular position.
3. **Movement path & ROM**: Exact eccentric/concentric bar or limb path (e.g., J-curve on bench press, vertical midfoot path on squat) plus safe bottom/top endpoints.
4. **Breathing & tempo**: Evidence-backed breathing cue (controlled exhale vs. bracing note for heavy compound lifts like Squat/Bench/RDL).
5. **Top 3–4 common mistakes**: Prioritize injuries/inefficiency beginners actually make, paired with a concrete single-sentence fix.
6. **Citation links**: Store 2 real, verified URLs per exercise in `sources[]` and display them discreetly at the bottom of the guide.

---

## 8. Phased POC → v1 Roadmap

```mermaid
flowchart LR
    S0["Stage 0: Wireframes & Plan (Now)"]
    S1["Stage 1: 3-Exercise Vertical POC"]
    S2["Stage 2: Batch 1 Research & Assets (+7)"]
    S3["Stage 3: Batch 2 Research & Assets (+7)"]
    S4["Stage 4: Batch 3 Research & Assets (+7)"]
    S5["Stage 5: QA, A11y & $0 Deploy"]

    S0 -->|"Approve wireframes & scope"| S1
    S1 -->|"Approve map, vector & anatomy style"| S2
    S2 --> S3 --> S4 --> S5
```

### Stage 0 — Wireframe & Plan Review *(Current Step)*
- Confirm the wireframes, route structure, 24-exercise roster, and visual tokens in this document.
- Optionally preview an **interactive visual wireframe** (low-fi clickable HTML mockup or static screen sketches) before creating the React/Vite codebase.

### Stage 1 — 3-Exercise Vertical-Slice POC *(Exit Gate Before Scaling)*
Scaffold `React + Vite + Tailwind CSS + TypeScript + React Router`, and build end-to-end **only 3 exercises** covering 3 completely different camera angles and equipment types:
1. **Push-Up** *(horizontal floor angle, Bodyweight, front/push)*
2. **One-Arm Dumbbell Row** *(bent-over bench angle, Dumbbells, back/pull)*
3. **Barbell Back Squat** *(standing side/3⁄4 angle, Barbell, lower-body/squat)*

**POC Acceptance Checklist (Go / No-Go before building the other 21):**
- [ ] Front/Back SVG body map highlights all 12 muscle groups smoothly on desktop hover, mobile tap, and keyboard `Tab` + `Enter`.
- [ ] Equipment + Difficulty filters and Search modal (`/` / `Ctrl+K`) return accurate instant results and clean empty states.
- [ ] `Clean Vector` poses read unmistakably even without reading the text (arrows, angles, alignment guides all crisp).
- [ ] `Detailed Anatomy` illustrations match the **exact pose angle**, look visually unified across all 3 exercises, and carry zero baked-in garbled text.
- [ ] Toggling `Clean Vector ⇄ Detailed Anatomy` is instant and persists across page navigation via `localStorage`.
- [ ] Graphs (Activation Bar Chart + Tempo Timeline) and Form Guide read comfortably on a 375px phone screen and 1440px desktop screen.
- [ ] Zero console errors; `npm run build` produces a pure static `dist/` folder ready for free hosting.

### Stage 2–4 — Populate Remaining 21 Exercises (3 Batches of 7)
- **Batch 1 (7):** Barbell Bench Press, Lat Pulldown, Dumbbell Overhead Press, Dumbbell Lateral Raise, Dead Bug, Standing Calf Raise, Seated Calf Raise.
- **Batch 2 (7):** Dumbbell Bicep Curl, Hammer Curl, Cable Tricep Pushdown, Overhead Dumbbell Tricep Extension, Dead Hang, Dumbbell Wrist Curl, Plank.
- **Batch 3 (7):** Bird-Dog, 45° Back Extension, Glute Bridge, Barbell Hip Thrust, Dumbbell Reverse Lunge, Dumbbell Romanian Deadlift, Lying Leg Curl.
- For each batch: run form research → write data JSON/TS → create Clean Vector pose SVGs → generate matching Detailed Anatomy `.webp` plate → visually review every image & link.

### Stage 5 — Polish, QA & \$0 Deployment
- **Automated checks:** TypeScript check, Vite production build, schema integrity test (verifying all 24 exercises have valid `muscleId`, unique `slug`, `activations` summing to `100`, existing `.webp` files, non-empty `sources`, and working `relatedSlugs`).
- **Manual UX & Accessibility checks:** Keyboard-only flow, WCAG AA contrast check, `375px` / `768px` / `1440px` screenshots, `prefers-reduced-motion` check, print preview (`@media print` tidy layout bonus if desired).
- **Deploy:** Push to GitHub and connect to **Cloudflare Pages** (recommended for unlimited static bandwidth and SPA fallback routing via `_redirects`), **Netlify**, or **GitHub Pages** at \$0/month.

---

## 9. Confirmed Decisions (2026-12-24)

1. **Wireframe & screen layout:** Confirmed — **Home** maximizes the centered interactive muscle diagram to take maximum screen height with zero intro text above it; the intro text moves into a dismissible **First-Visit Welcome Popup** (re-openable via `[? Info]`). Muscle List, Exercise Guide, and Search Modal approved as sketched.
2. **Default drawing mode on first visit:** Confirmed — **`Clean Vector`** first (instant load, crisp angles/arrows), with toggle to `Detailed Anatomy` persisted in `localStorage`.
3. **Color theme for POC:** Confirmed — **Light Editorial** theme.
4. **24-exercise roster:** Confirmed — proceed with the 12 muscle groups and 24 staple exercises in Section 6 (expand later after v1).
5. **Next step sequence:** Confirmed — build a **clickable low-fi HTML wireframe** first ([muscleguru-lofi-wireframe.html](../wireframes/muscleguru-lofi-wireframe.html)), then proceed to the **3-exercise React + Vite + Tailwind POC** after wireframe sign-off.

---

## 10. Post-v1 Backlog & Future Sprints (Keep in Mind — Do Not Build in POC)

These suggestions are captured here so the v1 React + Vite schema stays future-proof without delaying the 3-exercise POC or 24-exercise starter set:

### 10.1 More Granular Muscles & Map Complexity Levels
- **Additional / smaller sub-muscles:** Split and expand beyond the 12 v1 groups in later sprints — e.g., **Traps** (upper/mid/lower), **Rhomboids**, **Lats** (separate from Upper Back), **Anterior / Lateral / Posterior Deltoids**, **Upper / Lower Chest**, **Obliques** (separate from Abs), **Adductors / Abductors**, **Hip Flexors**, **Brachialis**, **Forearm Flexors / Extensors**, and **Gastrocnemius / Soleus** *(note: Calves are already included in v1 as a unified group, ready to split later)*.
- **Two distinct "level" concepts (inspired by MuscleWiki):**
  1. **Progressive Body Map Granularity (`mapLayer`):** The interactive SVG graph itself will scale across every muscle level as the user switches the level selector — from **big major muscle groups** (`Standard` / Basic: 12 groups in v1) → **medium sub-groups** (`Intermediate`, e.g., separating Traps, Lats, Obliques, Adductors) → **every smaller individual muscle** (`Detailed` / Advanced, e.g., Anterior/Lateral/Posterior Delts, Upper/Lower Chest, Gastrocnemius/Soleus, Forearm Flexors/Extensors), plus optional **`Joints`** view. Switching levels dynamically changes which SVG regions are drawn and clickable (not just labels).
  2. **Exercise Difficulty Levels (`Beginner` / `Intermediate` / `Advanced`):** Schema already supports all 3 values (`20 Beginner`, `4 Intermediate`, `0 Advanced` in the v1 starter set — add `Advanced` movements in later waves).
- **Schema guardrail:** Give future sub-muscles a `parentMuscleId` pointing up to their parent group (forming a clean muscle tree: *big → medium → small*) so switching map levels rolls up exercise counts accurately and keeps old `/muscles/:muscleId` URLs alive with zero breaking changes.

### 10.2 Stretches, Mobility & Additional Exercise Categories
- **Broader movement library beyond strength lifts:** Add **`Stretches`**, **`Mobility / Warm-Up`**, **`Recovery`**, **`Cardio`**, and **`Yoga / Pilates`** sections in later sprints (similar to MuscleWiki's non-lifting categories).
- **Hold-based prescriptions:** Stretches and isometric recovery drills should work smoothly with time-based prescriptions (e.g., `2 × 30 sec hold / side`) alongside rep-based strength entries.
- **Planned UI placement:** Add a clean **Category / Modality filter** (or `Strength | Stretches & Mobility` tabs on each muscle page) once stretch entries are added, keeping strength browsing uncluttered.
- **Schema guardrail:** `category: ExerciseCategory` is already included in the TypeScript schema (defaulting to `'strength'` for all 24 v1 staples).

### 10.3 Other Planned Post-v1 Enhancements
- **SEO upgrade:** Static prerendering / SSG (`vite-react-ssg` or build-time route snapshots), per-page `<title>` / OpenGraph meta tags, `sitemap.xml`, and `JSON-LD` `HowTo` markup.
- **No-account extras:** `localStorage` favorites/bookmarks, printable one-page gym cheat sheets (`@media print`), Dark/Light theme toggle, `Male`/`Female` silhouette toggle (if desired), and calculators (1RM / macro / calorie).

---

## 11. User Review Feedback & Pending Polish (2026-12-24)

Noted for the next polish pass (no code changes made yet):

1. **Light / Dark Mode Toggle**
   - Add a clean theme toggle in the header persisted in `localStorage` (respecting Light as default).
   - Ensure strong contrast across the drafting-grid background, SVG body map, Clean Vector pose strokes/labels, and Detailed Anatomy plates (keep a crisp framed surface behind `#FFFFFF` anatomy plates so they integrate smoothly in dark mode).
2. **Clearer Primary Body Shapes in Clean Vector Diagrams**
   - Keep Clean Vector diagrams simple and uncluttered — do **not** over-detail them.
   - Add minimal recognizable primary body landmarks (e.g., head circle, simple torso/hip orientation, feet/hands cues) wherever a pose currently reads ambiguously so users can immediately tell which body part is which (e.g., closeup/bench-supported moves like *Dumbbell Wrist Curl*, *45° Back Extension*, *Leg Curl*, etc.).
   - **Pending user input:** Specific list of exercises the user wants updated first.
3. **Pending Detailed Anatomy Plates (14 total)**
   - Batch 2 (7) & Batch 3 (7) plates remain cleanly marked `status: 'pending'` awaiting `generate_image` quota reset.
