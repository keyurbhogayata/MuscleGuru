import type { MuscleActivation } from '../../types/exercise';

interface ActivationBarChartProps {
  activations: MuscleActivation[];
}

const ROLE_COLORS = {
  primary: 'bg-primary-mover',
  secondary: 'bg-secondary-mover',
  stabilizer: 'bg-stabilizer-mover',
} as const;

export function ActivationBarChart({ activations }: ActivationBarChartProps) {
  return (
    <section className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-4 sm:p-[18px]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
          Muscle Activation Split
        </h2>
        <span className="font-mono text-[10px] text-ink-subtle tabular-nums">Sum = 100%</span>
      </div>

      <div className="flex flex-col gap-2.5">
        {activations.map((item) => (
          <div key={item.muscleId}>
            <div className="flex items-baseline justify-between gap-2 text-[13px] mb-1">
              <span>
                <strong className="text-ink">{item.label}</strong>{' '}
                <span className="text-[11px] text-ink-subtle">({item.role})</span>
              </span>
              <span className="font-mono font-bold tabular-nums text-ink">~{item.percentEstimate}%</span>
            </div>
            <div
              className="h-3 bg-surface-muted border border-line rounded overflow-hidden"
              role="progressbar"
              aria-label={`${item.label} activation estimate`}
              aria-valuenow={item.percentEstimate}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`h-full rounded-sm ${ROLE_COLORS[item.role]}`}
                style={{ width: `${item.percentEstimate}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 font-mono text-[11px] text-ink-subtle italic">
        * Illustrative learning estimate based on biomechanics, not direct lab EMG readings.
      </p>
    </section>
  );
}
