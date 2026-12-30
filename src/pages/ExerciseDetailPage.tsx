import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BodyMapSvg } from '../components/body-map/BodyMapSvg';
import { DrawingViewer } from '../components/exercise/DrawingViewer';
import { ActivationBarChart } from '../components/exercise/ActivationBarChart';
import { TempoTimeline } from '../components/exercise/TempoTimeline';
import { FormGuideSections } from '../components/exercise/FormGuideSections';
import { MUSCLES, MUSCLE_MAP, getCategoryLabel, getEquipmentLabel } from '../data/muscles';
import { EXERCISES, getExerciseBySlug } from '../data/exercises';
import { getAncestors, resolveRoleMapForLayer } from '../lib/muscleTree';
import { useDrawingMode } from '../hooks/useDrawingMode';
import type { MuscleId, MuscleRole } from '../types/exercise';

export function ExerciseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [drawingMode, setDrawingMode] = useDrawingMode();
  const exercise = slug ? getExerciseBySlug(slug) : undefined;

  useEffect(() => {
    if (exercise) {
      document.title = `${exercise.name} — Form Guide | MuscleGuru`;
    }
    return () => {
      document.title = 'MuscleGuru — Free Interactive Exercise & Form Guide';
    };
  }, [exercise]);

  if (!exercise) {
    return (
      <div className="max-w-[1160px] mx-auto px-4 py-12 text-center">
        <div className="bg-surface border-[1.5px] border-dashed border-line-strong rounded-[10px] p-9">
          <h1 className="text-xl font-bold mb-2">Exercise not found</h1>
          <p className="text-sm text-ink-muted mb-4">
            Return to the muscle map or browse the {EXERCISES.length} live exercise guides.
          </p>
          <Link to="/" className="inline-block px-4 py-2 rounded-md bg-ink text-ink-inverse text-sm font-semibold hover:opacity-90">
            ← Back to Muscle Map
          </Link>
        </div>
      </div>
    );
  }

  const primaryMuscle = MUSCLE_MAP[exercise.primaryMuscle];
  const ancestors = getAncestors(primaryMuscle.id, MUSCLES).reverse();
  const roleMap = resolveRoleMapForLayer(
    exercise.activations,
    'standard',
    MUSCLES,
  ) as Partial<Record<MuscleId, MuscleRole>>;

  const related = exercise.relatedSlugs
    .map((s) => EXERCISES.find((e) => e.slug === s))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const roleBadgeClass = {
    primary: 'border-primary-mover text-primary-mover bg-red-50 dark:bg-red-950/60 dark:text-red-300 dark:border-red-500/70',
    secondary: 'border-secondary-mover text-amber-800 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-500/70',
    stabilizer: 'border-stabilizer-mover text-stabilizer-mover bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-500/70',
  } as const;

  const roleSwatchClass = {
    primary: 'bg-primary-mover',
    secondary: 'bg-secondary-mover',
    stabilizer: 'bg-stabilizer-mover',
  } as const;

  return (
    <div className="max-w-[1160px] mx-auto px-3 sm:px-5 pt-5 pb-14">
      <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle mb-3.5 flex-wrap">
        <Link to="/" className="hover:text-ink hover:underline">
          Home
        </Link>
        {ancestors.map((anc) => (
          <span key={anc.id} className="inline-flex items-center gap-2">
            <span>/</span>
            <Link to={`/muscles/${anc.id}`} className="hover:text-ink hover:underline">
              {anc.name}
            </Link>
          </span>
        ))}
        <span>/</span>
        <Link to={`/muscles/${primaryMuscle.id}`} className="hover:text-ink hover:underline">
          {primaryMuscle.name}
        </Link>
        <span>/</span>
        <strong className="text-ink">{exercise.name}</strong>
      </div>

      <div className="mb-4 flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <h1 className="text-[28px] sm:text-[34px] font-bold tracking-tight leading-[1.1] text-ink">
            {exercise.name}
          </h1>
          <div className="flex flex-wrap gap-1.5">
            <Link
              to={`/exercises?cat=${exercise.category}`}
              className="font-mono text-[11px] font-semibold uppercase px-2 py-0.5 rounded border border-primary-mover text-red-700 bg-red-50 hover:bg-red-100 hover:border-red-700 transition dark:bg-red-950/60 dark:text-red-300 dark:border-red-500/70 dark:hover:bg-red-950/85 dark:hover:border-red-400"
            >
              {getCategoryLabel(exercise.category)}
            </Link>
            {(exercise.secondaryCategories ?? []).map((sec) => (
              <Link
                key={sec}
                to={`/exercises?cat=${sec}`}
                className="font-mono text-[11px] font-semibold uppercase px-2 py-0.5 rounded border border-line-strong bg-surface-muted text-ink-muted hover:border-ink hover:text-ink transition"
              >
                {getCategoryLabel(sec)}
              </Link>
            ))}
            <span
              className={`font-mono text-[11px] font-semibold uppercase px-2 py-0.5 rounded border ${
                exercise.difficulty === 'beginner'
                  ? 'border-teal-600 text-teal-700 bg-teal-50 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-500/70'
                  : 'border-violet-600 text-violet-700 bg-violet-50 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-500/70'
              }`}
            >
              {exercise.difficulty}
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase px-2 py-0.5 rounded border border-line-strong bg-surface-muted text-ink">
              {exercise.mechanic}
            </span>
          </div>
        </div>
        <p className="text-[15px] text-ink-muted max-w-[74ch]">{exercise.formGuide.summary}</p>
      </div>

      {/* Top Grid: Drawing Viewer (Left) + Snapshot & Targeted Muscles (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(275px,1fr)] gap-4 mb-4">
        <DrawingViewer exercise={exercise} mode={drawingMode} onModeChange={setDrawingMode} />

        <div className="flex flex-col gap-4">
          <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-3">
              At-a-Glance Snapshot
            </h2>
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-2.5">
              <div className="border-b border-dashed border-line pb-1.5">
                <div className="font-mono text-[10px] uppercase text-ink-subtle">Equipment</div>
                <div className="text-sm font-bold text-ink">{getEquipmentLabel(exercise.equipment)}</div>
              </div>
              <div className="border-b border-dashed border-line pb-1.5">
                <div className="font-mono text-[10px] uppercase text-ink-subtle">Mechanic</div>
                <div className="text-sm font-bold capitalize text-ink">{exercise.mechanic}</div>
              </div>
              <div className="border-b border-dashed border-line pb-1.5">
                <div className="font-mono text-[10px] uppercase text-ink-subtle">Force</div>
                <div className="text-sm font-bold capitalize text-ink">{exercise.force}</div>
              </div>
              <div className="border-b border-dashed border-line pb-1.5">
                <div className="font-mono text-[10px] uppercase text-ink-subtle">Difficulty</div>
                <div className="text-sm font-bold capitalize text-ink">{exercise.difficulty}</div>
              </div>
              <div className="col-span-2 border-b border-dashed border-line pb-1.5">
                <div className="font-mono text-[10px] uppercase text-ink-subtle">Grip / Setup</div>
                <div className="text-[13px] font-bold text-ink">{exercise.grip}</div>
              </div>
              <div className="col-span-2">
                <div className="font-mono text-[10px] uppercase text-ink-subtle">Starter Prescription</div>
                <div className="font-mono text-sm font-bold tabular-nums text-ink">
                  {exercise.starterPrescription}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-3">
              Targeted Muscles
            </h2>
            <div className="flex items-center justify-center gap-3 mb-3">
              {(['front', 'back'] as const).map((view) => (
                <div key={view} className="flex flex-col items-center gap-0.5">
                  <BodyMapSvg view={view} roleMap={roleMap} className="h-[150px] w-auto" />
                  <span className="font-mono text-[10px] uppercase text-ink-subtle">{view}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-1.5">
              {exercise.activations.map((act) => (
                <Link
                  key={act.muscleId}
                  to={`/muscles/${act.muscleId}`}
                  className="flex items-center justify-between gap-2 px-2.5 py-1.5 border border-line rounded-md text-[13px] bg-surface hover:border-ink transition"
                >
                  <span className="inline-flex items-center gap-2 min-w-0 truncate">
                    <span className={`w-2.5 h-2.5 rounded-[2px] shrink-0 ${roleSwatchClass[act.role]}`} />
                    <span className="truncate text-ink">{act.label}</span>
                  </span>
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded border shrink-0 ${roleBadgeClass[act.role]}`}
                  >
                    {act.role}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Mid Grid: Activation Bar Chart + Tempo Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <ActivationBarChart activations={exercise.activations} />
        <TempoTimeline
          tempo={exercise.tempo}
          breathing={exercise.breathing}
          timingMode={exercise.timingMode}
          holdProfile={exercise.holdProfile}
          intervalProfile={exercise.intervalProfile}
        />
      </div>

      <FormGuideSections exercise={exercise} />

      <section className="mt-4 bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-2.5">
          More Live Exercises
        </h2>
        <div className="flex flex-wrap gap-2">
          {related.map((r) => (
            <Link
              key={r.slug}
              to={`/exercises/${r.slug}`}
              className="px-3 py-1 rounded-full border border-line-strong text-xs font-medium text-ink-muted hover:border-ink hover:text-ink transition"
            >
              {r.name}{' '}
              <span className="font-mono text-[10px] text-ink-muted">
                ({getEquipmentLabel(r.equipment)})
              </span>
            </Link>
          ))}
          <Link
            to={`/muscles/${primaryMuscle.id}`}
            className="px-3 py-1 rounded-full border border-line-strong text-xs font-medium text-ink-muted hover:border-ink hover:text-ink transition"
          >
            All {primaryMuscle.name} →
          </Link>
        </div>
      </section>
    </div>
  );
}
