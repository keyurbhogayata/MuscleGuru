import type { Exercise } from '../../types/exercise';

interface FormGuideSectionsProps {
  exercise: Exercise;
}

export function FormGuideSections({ exercise }: FormGuideSectionsProps) {
  const { formGuide, sources, reviewedAt } = exercise;

  return (
    <div className="flex flex-col gap-4">
      <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-3">
          1. How to Do It (Step-by-Step)
        </h2>
        <ol className="flex flex-col gap-2.5 list-none m-0 p-0">
          {formGuide.steps.map((step, idx) => (
            <li
              key={step.title}
              className="grid grid-cols-[32px_1fr] gap-3 p-3 border border-line rounded-md bg-surface-muted/70"
            >
              <span className="w-7 h-7 rounded-full border-[1.5px] border-ink bg-surface grid place-items-center font-mono text-xs font-bold text-ink">
                {idx + 1}
              </span>
              <div>
                <h3 className="text-[14px] font-bold text-ink mb-0.5">{step.title}</h3>
                <p className="text-[13px] text-ink-muted leading-relaxed">{step.instruction}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-3">
          2. How to Keep Proper Form (Checklist)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {formGuide.properFormChecklist.map((item) => (
            <div
              key={item.category}
              className="p-3 border border-line border-l-[3px] border-l-ink rounded-md bg-surface"
            >
              <div className="font-mono text-[11px] font-bold uppercase text-ink mb-1">
                {item.category}
              </div>
              <p className="text-[13px] text-ink-muted leading-snug">{item.cue}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-3">
            3. Common Mistakes &amp; Fixes
          </h2>
          <div className="flex flex-col gap-2.5">
            {formGuide.commonMistakes.map((item) => (
              <div
                key={item.mistake}
                className="p-3 border border-line border-l-[3px] border-l-primary-mover rounded-md bg-red-50/40 dark:bg-red-950/40"
              >
                <div className="text-[13px] font-bold text-red-900 dark:text-red-300">✕ {item.mistake}</div>
                <div className="text-xs text-ink-muted mt-1">Why it matters: {item.whyItMatters}</div>
                <div className="text-xs text-teal-800 dark:text-teal-300 font-semibold mt-1">✓ Fix: {item.fix}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-3">
            Safety, Modifications &amp; Sources
          </h2>
          <ul className="list-disc pl-5 text-[13px] text-ink-muted space-y-1.5 mb-3">
            {formGuide.safetyNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>

          <div className="flex flex-col gap-1.5 mb-4">
            <div className="px-2.5 py-2 border border-dashed border-line-strong rounded-md bg-surface-muted text-xs text-ink-muted">
              <strong className="text-ink">Easier option:</strong> {formGuide.easierVariant}
            </div>
            {formGuide.harderVariant && (
              <div className="px-2.5 py-2 border border-dashed border-line-strong rounded-md bg-surface-muted text-xs text-ink-muted">
                <strong className="text-ink">Harder option:</strong> {formGuide.harderVariant}
              </div>
            )}
          </div>

          <div className="font-mono text-[10px] uppercase text-ink-subtle mb-1.5">
            Researched References (reviewed {reviewedAt})
          </div>
          <div className="flex flex-col gap-1.5">
            {sources.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 border border-line rounded text-[11px] font-mono text-ink-muted hover:border-ink hover:text-ink transition break-words leading-snug"
              >
                ↗ {src.title}
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
