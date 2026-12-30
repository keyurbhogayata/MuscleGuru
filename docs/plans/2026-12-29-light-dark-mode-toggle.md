# Light / Dark Mode Toggle — Feasibility Audit & Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `subagent-driven-development` (recommended) or `executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a persistent, zero-flash **Light / Dark mode toggle** in the `Header` that themes the full app UI, the interactive Home/mini body-map SVGs, and all 120 Clean Vector pose SVGs cleanly — while integrating the 23+ medical-textbook `#FFFFFF` Detailed Anatomy WebP plates comfortably without distorting their semantic muscle colors.

**Architecture:** Use Tailwind CSS v4's class-based dark variant (`@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));`) backed by CSS custom properties on `:root` and `[data-theme="dark"]`. Default to the user's **OS color scheme (`prefers-color-scheme`)** on first visit, updating live if the OS theme changes, until the user clicks the toggle — which saves an explicit `'light' | 'dark'` override in `localStorage` (`muscleguru_theme`). Apply the resolved theme in a tiny inline `<script>` in `index.html` (updating both `data-theme` and `<meta name="theme-color">`) to eliminate first-paint flash. Theme the Home/mini SVG body maps via CSS vars (including `hatch-secondary`), theme all 120 Clean Vector SVGs via one zero-churn stylesheet mapping their exact 14 hex values under `[data-theme="dark"] .vector-pose-svg`, and soften Detailed Anatomy `#FFFFFF` plates inside a crisp framed mat (`brightness(0.92) contrast(1.03)`) without breaking red/orange/blue muscle washes.

**Tech Stack:** React 19, Vite 7, Tailwind CSS v4, TypeScript 5.9 (`strict`), `localStorage`. Zero new npm dependencies.

---

## Confirmed Post-10.1-C Implementation Sequence

1. **Light / Dark Mode Toggle** *(this plan)*
2. **Remaining WebP Backfill** (`17` pending plates, starting with `lying-leg-curl.webp`)
3. **Section 10.2** (*Stretches, Warm-Up, Cardio, Yoga & `Joints` Layer*)
4. **Clearer Primary Body Shapes** in Clean Vector diagrams (user-supplied list + simple head/torso landmarks)
5. **Section 10.3** (*SEO prerendering, `sitemap.xml`, `JSON-LD` `HowTo`, bookmarks, print sheets, calculators*)
6. **Small UI text polish** (header, footer, microcopy)
7. **Optional extra exercises**

---

## Feasibility Audit (Verified Against Codebase at `0b9d7e8`)

| Surface | Feasibility | Exact Findings & Strategy |
| --- | --- | --- |
| **Home Page Body Map** (`Basic` / `Intermediate` / `Advanced` + mini maps) | **✅ 100% Feasible** | All colors live in `src/index.css` plus 2 literal colors inside `BodyMapSvg.tsx`'s `<pattern id={hatchPatternId}>` (`#eef2f6`, `#d97706`). Switch to CSS vars (`--map-*`, `--hatch-bg`, `--hatch-stripe`) for crisp blueprint-dark slate silhouette + luminous vermilion/amber hover states. |
| **Clean Vector Pose Diagrams** (`120` frames across `VectorPoseFrame.tsx` + `Wave2VectorPoseFrames.tsx`) | **✅ 100% Feasible (zero diff churn)** | Automated audit found **only 14 unique hex colors** across both files (`1,568` total occurrences: `#0f172a` 549, `#64748b` 213, `#94a3b8` 150, `#dc2626` 140, `#475569` 131, `#fff` 126, `#0d9488` 90, `#0f766e` 74, `#e2e8f0` 56, `#6d28d9` 45, `#7c3aed` 37, `#cbd5e1` 32, `#d97706` 5, `#f8fafc` 3). Add `.vector-pose-svg` on rendered `<svg>` elements (or wrap in `.vector-pose-frame`) and override those exact 14 hex values via CSS attribute selectors under `[data-theme="dark"]` — author CSS overrides SVG presentation attributes cleanly with **zero `!important`**, zero edits to 2,400 lines of geometry, and zero breakage to future poses using the same palette! |
| **Detailed Anatomy WebP Plates** (`23` ready + `17` queued on solid `#FFFFFF`) | **⚠️ Framed Mat Recommended (Do NOT plain-`invert()`)** | Plates are opaque raster JPG→WebP on `#FFFFFF` (not transparent). Plain `filter: invert(1)` flips **vermilion red → cyan**, **amber orange → blue**, and **blue → yellow**, breaking the semantic color legend. **Recommended:** keep plates accurate inside a soft matte frame (`bg-[#f1f5f9]` dark container mat + subtle `brightness(0.92) contrast(1.03)` so white glare softens in dark rooms while red/orange/blue stays 100% faithful). *(Optionally test `invert(0.93) hue-rotate(180deg)` side-by-side on 4 plates during QA only if you want dark-paper plates — do NOT enable globally without visual sign-off.)* Keep generating the 17 pending plates on the **same locked `#FFFFFF` template** so all 40 stay unified. |
| **App UI Chrome, Buttons & Badges** | **✅ 100% Feasible** | Audit found **`text-white` 27 times** (mostly paired with `bg-ink` active pills/buttons) and **~25 tinted badge classes** (`bg-red-50`, `bg-amber-50`, `bg-blue-50`, `bg-teal-50`, `bg-violet-50`, `bg-emerald-50`, `bg-white/*`, `bg-slate-50/*`). **Critical catch:** if `--color-ink` flips light in dark mode, `bg-ink text-white` loses contrast! Introduce `--color-ink-inverse` (`#ffffff` in light, `#0f172a` in dark) and replace `bg-ink text-white` → `bg-ink text-ink-inverse`, plus theme-safe `bg-surface/*` and `dark:` badge tints. |

---

## Color Token Design (High-Contrast Editorial Light ⇄ Blueprint Dark)

| CSS Token | Light (`:root`, default) | Dark (`[data-theme="dark"]`) | Purpose |
| --- | --- | --- | --- |
| `--color-paper` | `#f6f7f9` | `#0b1120` | Drafting-paper page canvas |
| `--color-paper-dot` | `#d7dde6` | `#1e293b` | Dot-grid pattern |
| `--color-surface` | `#ffffff` | `#111827` | Cards, header, modals, bottom dock |
| `--color-surface-muted` | `#f0f2f6` | `#1e293b` | Pill track, subtle headers, metadata bars |
| `--color-ink` | `#0f172a` | `#f1f5f9` | Headings, active pill fills, primary text |
| `--color-ink-inverse` | `#ffffff` | `#0f172a` | Text/icons sitting on `bg-ink` active buttons |
| `--color-ink-muted` | `#475569` | `#cbd5e1` | Body & secondary text |
| `--color-ink-subtle` | `#64748b` | `#94a3b8` | Mono captions, breadcrumbs, hints |
| `--color-line` | `#d4dce6` | `#263244` | Hairline dividers & card borders |
| `--color-line-strong` | `#94a3b8` | `#475569` | Stronger card & pill borders |
| `--color-primary-mover` | `#dc2626` | `#f87171` | Primary muscle / vector mover (AA on dark) |
| `--color-secondary-mover` | `#d97706` | `#fbbf24` | Secondary muscle |
| `--color-stabilizer-mover` | `#2563eb` | `#60a5fa` | Stabilizer muscle |
| `--color-arrow` | `#0d9488` | `#2dd4bf` | Motion arrows |
| `--color-angle` | `#7c3aed` | `#a78bfa` | Joint angle arcs |
| `--color-guide` | `#64748b` | `#94a3b8` | Neutral alignment guide |
| `--map-silhouette-fill` | `#eef1f5` | `#172033` | Neutral torso/head/limb silhouette |
| `--map-silhouette-stroke` | `#94a3b8` | `#475569` | Silhouette contour |
| `--map-region-fill` | `#dde3ec` | `#263348` | Active clickable muscle region |
| `--map-region-stroke` | `#334155` | `#94a3b8` | Region outline |
| `--map-dimmed-fill` | `#eef2f6` | `#131c2e` | Equipment-filtered 0-match region |
| `--map-empty-fill` | `#f8fafc` | `#0f172a` | Empty-layer dashed region |
| `--map-hatch-bg` | `#eef2f6` | `#1e293b` | `hatch-secondary` pattern base |
| `--map-hatch-stripe` | `#d97706` | `#fbbf24` | `hatch-secondary` diagonal stripe |

---

## File Structure

| Action | File | Responsibility |
| --- | --- | --- |
| Modify | `index.html` | Add tiny inline `<script>` before app mount to apply saved `muscleguru_theme` or OS `prefers-color-scheme` with zero flash (including `<meta name="theme-color">`). |
| Create | `src/hooks/useTheme.ts` | `'light' | 'dark'` hook defaulting to OS `prefers-color-scheme` (with live `matchMedia` `'change'` listener when unset), saving explicit overrides to `localStorage` (`muscleguru_theme`), cross-tab `storage` sync, and updating `document.documentElement.dataset.theme` + `<meta name="theme-color">`. |
| Modify | `src/index.css` | Add `@custom-variant dark`, `[data-theme="dark"]` token overrides, `--color-ink-inverse`, theme-aware body-map rules, `.drafting-grid` dark colors, `.vector-pose-svg` dark hex mapping (all 14 colors), and `.anatomy-plate-frame` soft matte dark framing. |
| Modify | `src/components/body-map/BodyMapSvg.tsx` | Replace hardcoded `#eef2f6` / `#d97706` inside `<pattern id={hatchPatternId}>` with `var(--map-hatch-bg)` / `var(--map-hatch-stripe)`. |
| Modify | `src/components/exercise/VectorPoseFrame.tsx` | Pass `vector-pose-svg` class on the wrapper or SVGs so `[data-theme="dark"] .vector-pose-svg` targets all 120 frames (both v1 and Wave 2) uniformly without touching 2,400 lines of geometry! |
| Modify | `src/components/exercise/Wave2VectorPoseFrames.tsx` | Ensure returned SVGs receive `vector-pose-svg` (via `className` passed from `VectorPoseFrame.tsx` — zero edit needed in `Wave2VectorPoseFrames.tsx` if `VectorPoseFrame.tsx` appends `vector-pose-svg` to `className` before switching!). |
| Modify | `src/components/layout/Header.tsx` | Add accessible Sun/Moon theme toggle button (`aria-label`, `aria-pressed`), fix `bg-white/95` → `bg-surface/95`, shadow `#0f172a` → `var(--color-ink)`. |
| Modify | `src/components/exercise/DrawingViewer.tsx` | Apply `.anatomy-plate-frame` around ready `<img>` plates, swap `bg-white` / `bg-slate-50/90` to `bg-surface` / `bg-surface-muted`, replace `bg-ink text-white` with `bg-ink text-ink-inverse`, and add `dark:` styles on the amber queued badge. |
| Modify | `src/pages/{HomePage,MuscleDetailPage,ExercisesDirectoryPage,ExerciseDetailPage,AboutPage}.tsx` & `src/components/{layout/{SearchModal,WelcomeModal,Footer},exercise/{ExerciseCard,ActivationBarChart,TempoTimeline,FormGuideSections}}.tsx` | Replace all `bg-ink text-white` → `bg-ink text-ink-inverse`, `bg-white/*` → `bg-surface/*`, `hover:bg-slate-800` → `hover:opacity-90`, and add `dark:` variants on semantic tinted badges (`red`, `amber`, `blue`, `teal`, `violet`, `emerald`). |

---

### Task 1: Add Zero-Flash Boot Script & `useTheme` Hook

**Files:**
- Modify: `index.html`
- Create: `src/hooks/useTheme.ts`

- [ ] **Step 1: Add inline theme bootstrap in `index.html` `<head>`**

```html
    <meta name="theme-color" content="#f6f7f9" />
    <script>
      try {
        var saved = window.localStorage.getItem('muscleguru_theme');
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        var theme = saved === 'dark' || saved === 'light' ? saved : (prefersDark ? 'dark' : 'light');
        if (theme === 'dark') {
          document.documentElement.dataset.theme = 'dark';
          var meta = document.querySelector('meta[name="theme-color"]');
          if (meta) meta.setAttribute('content', '#0b1120');
        }
      } catch {}
    </script>
```

- [ ] **Step 2: Create `src/hooks/useTheme.ts`**

Follow `useDrawingMode.ts` conventions (safe `try/catch`, cross-tab `storage` listener):
- Read explicit saved override (`'light' | 'dark' | null`) from `localStorage.getItem('muscleguru_theme')`.
- When `null`, resolve from `window.matchMedia('(prefers-color-scheme: dark)').matches` and subscribe to the media query `'change'` event so OS theme switches apply live.
- On toggle, persist `'light'` or `'dark'` to `localStorage` (overriding OS preference until cleared).
- On `storage` event (`event.key === 'muscleguru_theme' || event.key === null`), update the override state (`null` resumes following OS).
- Sync `document.documentElement.dataset.theme` (`'dark'` vs removed/`'light'`) and `<meta name="theme-color">` (`#f6f7f9` light / `#0b1120` dark).

- [ ] **Step 3: Commit**

```bash
git add index.html src/hooks/useTheme.ts
git commit -m "feat: add useTheme hook and zero-flash dark-mode bootstrap"
```

---

### Task 2: Theme Tokens, Body Map Vars & Clean Vector Dark Override Sheet

**Files:**
- Modify: `src/index.css`
- Modify: `src/components/body-map/BodyMapSvg.tsx`
- Modify: `src/components/exercise/VectorPoseFrame.tsx`

- [ ] **Step 1: Update `src/index.css`**
  - Add `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` right after `@import "tailwindcss";`.
  - Add `--color-ink-inverse: #ffffff;` and `--map-*` defaults in `@theme`.
  - Add `[data-theme="dark"]` block overriding every token from the table above (`color-scheme: dark;`).
  - Update `.body-silhouette`, `.body-detail-line`, `.muscle-region`, `.is-dimmed`, `.is-secondary-only`, `.is-empty-layer`, `.mini-region`, and `.drafting-grid` to reference `var(--map-*)` / `var(--color-*)` tokens.
  - Add `[data-theme="dark"] .vector-pose-svg` overrides for all 14 verified hex values:
    - `[stroke="#0f172a"]` → `#e2e8f0`, `[fill="#0f172a"]` → `#e2e8f0`
    - `[stroke="#475569"]` → `#cbd5e1`, `[fill="#475569"]` → `#cbd5e1`
    - `[stroke="#64748b"]` → `#94a3b8`, `[fill="#64748b"]` → `#94a3b8`
    - `[stroke="#94a3b8"]` → `#64748b`, `[fill="#94a3b8"]` → `#64748b`
    - `[stroke="#cbd5e1"]` → `#475569`, `[fill="#cbd5e1"]` → `#475569`
    - `[stroke="#e2e8f0"]` → `#334155`, `[fill="#e2e8f0"]` → `#1e293b`
    - `[fill="#f8fafc"]` → `#1e293b`
    - `[fill="#fff"]` → `#0f172a` *(head circles and bar-end cutouts match dark canvas cleanly!)*
    - `[stroke="#dc2626"]` → `#f87171`, `[fill="#dc2626"]` → `#f87171`
    - `[stroke="#0d9488"]` → `#2dd4bf`, `[fill="#0d9488"]` → `#2dd4bf`
    - `[fill="#0f766e"]` → `#5eead4`
    - `[stroke="#7c3aed"]` → `#a78bfa`, `[fill="#7c3aed"]` → `#a78bfa`
    - `[fill="#6d28d9"]` → `#c4b5fd`
    - `[stroke="#d97706"]` → `#fbbf24`, `[fill="#d97706"]` → `#fbbf24`
  - Add `.anatomy-plate-frame` for Detailed Anatomy WebP plates:
    - Light: `background: #ffffff;`
    - Dark: `background: #e2e8f0; padding: 8px; border-radius: 6px;` with `img { border-radius: 4px; filter: brightness(0.92) contrast(1.03); }` (softens `#FFFFFF` glare without inverting red/orange/blue washes!).
  - Keep `@media print` forcing light colors (`color-scheme: light`, white background) so printable sheets stay ink-friendly!

- [ ] **Step 2: Wire hatch pattern vars in `BodyMapSvg.tsx`**
  - In `<pattern id={hatchPatternId}>`, replace `fill="#eef2f6"` → `fill="var(--map-hatch-bg)"` and `stroke="#d97706"` → `stroke="var(--map-hatch-stripe)"`.

- [ ] **Step 3: Append `vector-pose-svg` once in `VectorPoseFrame.tsx`**
  - Change `className = 'w-full h-auto block'` to compute `const svgClassName = \`vector-pose-svg \${className}\`;` and pass `svgClassName` into `renderWave2VectorPose` (plus replace `className={className}` → `className={svgClassName}` inside `VectorPoseFrame.tsx` with one clean single-line replace — zero geometry edits, zero edits to `Wave2VectorPoseFrames.tsx`!).

- [ ] **Step 4: Run `npm run typecheck && npm run build` and commit**

```bash
git add src/index.css src/components/body-map/BodyMapSvg.tsx src/components/exercise/VectorPoseFrame.tsx
git commit -m "feat: add dark-mode CSS tokens and SVG theme mappings"
```

---

### Task 3: Header Toggle & Inverse/Badge Contrast Sweep Across All Components

**Files:**
- Modify: `src/components/layout/Header.tsx`
- Modify: `src/components/exercise/DrawingViewer.tsx`
- Modify: `src/pages/{HomePage,MuscleDetailPage,ExercisesDirectoryPage,ExerciseDetailPage,AboutPage}.tsx`
- Modify: `src/components/layout/{SearchModal,WelcomeModal,Footer}.tsx`
- Modify: `src/components/exercise/{ExerciseCard,ActivationBarChart,TempoTimeline,FormGuideSections}.tsx`

- [ ] **Step 1: Add Sun/Moon toggle button in `Header.tsx`**
  - Place a compact `34×34px` / `36×36px` icon button (`aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}`, `aria-pressed={theme === 'dark'}`, `title=...`) right beside `Nav` so it fits comfortably on `375px` mobile with zero overflow!
  - Swap `bg-white/95` → `bg-surface/95` and `shadow-[2px_2px_0_#0f172a]` → `shadow-[2px_2px_0_var(--color-ink)]`.

- [ ] **Step 2: Swap all `bg-ink ... text-white` → `text-ink-inverse` & `bg-white*` → `bg-surface*`**
  - Ensure **zero** active buttons/pills/tooltips have unreadable light-on-light contrast in dark mode!
  - Note: in `HomePage.tsx` tooltip (`bg-ink text-white` → `bg-ink text-ink-inverse` and `text-slate-300` → `text-ink-inverse/75`).
  - Note: in `DrawingViewer.tsx`, wrap ready `<img>` inside `.anatomy-plate-frame`, and remove hardcoded `bg-white` on `<img>`.

- [ ] **Step 3: Add `dark:` tint variants on all semantic badges**
  - Red (`primary`), Amber (`secondary` / `queued`), Blue (`stabilizer`), Teal (`beginner`), Violet (`intermediate`), Emerald (`strength`).
  - Check WCAG AA (`≥4.5:1`) contrast on every badge text/background pair!

- [ ] **Step 4: Run `npm run typecheck && npm run test:tree && npm run test:schema && npm run build` and commit**

```bash
git add src/components/ src/pages/
git commit -m "feat: add Header theme toggle and dark-mode contrast sweep"
```

---

### Task 4: Full Browser QA (Light + Dark on Every Surface, Desktop + `375px` Mobile)

- [ ] Verify first load (no `localStorage` key) matches **OS `prefers-color-scheme`** with zero flash (test both emulated Light and Dark OS settings).
- [ ] Toggle manually (overriding OS), reload page → confirms saved explicit choice persists in `localStorage` and ignores OS changes.
- [ ] Clear `localStorage` key → confirms live OS `prefers-color-scheme` change switches theme immediately.
- [ ] Visually inspect **every key surface in Dark mode**:
  1. `/` **Basic**, **Intermediate**, and **Advanced** (`Full` + `Legs` zoom, Front & Back) — verify silhouette, active muscles, hatched `is-secondary-only` (`rhomboids-mid-back`, `abductors`, `teres-major`, `brachioradialis`), hover/tooltip, and Quick Jump chips.
  2. `/exercises/barbell-bench-press` (**Clean Vector** — verify head circles, dark canvas, readable teal/violet captions, `#f87171` active mover!).
  3. `/exercises/barbell-bench-press` (**Detailed Anatomy** — verify soft matte plate frame, faithful red/orange/blue washes, zero harsh white glare!).
  4. `/exercises/cable-face-pull` (Wave 2 **Clean Vector** + queued plate badge).
  5. `/muscles/traps`, `/exercises`, Search modal (`/`), Welcome modal (`?`), and `About` page.
  6. Mobile `375×812` Header — verify Sun/Moon toggle fits with zero horizontal overflow.
  7. `@media print` preview check (remains light & ink-friendly).
- [ ] Check zero JS console errors and zero 4xx/5xx responses.

---

## Self-Review Checklist
- **Feasibility answered honestly:** Home map ✅, 120 Clean Vector SVGs ✅ (exact 14 hex values verified by script), 23+ Detailed Anatomy WebPs ⚠️ framed mat recommended (plain `invert()` ruins red/orange/blue legend!).
- **Critical pitfall caught upfront:** `text-white` (27 occurrences) on `bg-ink` buttons needs `--color-ink-inverse`.
- **Sequence recorded:** Light/Dark → WebP backfill → 10.2 → Clearer vector shapes → 10.3 → UI text polish → Optional extra exercises.
- **No placeholders:** Exact file paths, token values, all 14 SVG hex mappings, storage key, and verification checklist included.
