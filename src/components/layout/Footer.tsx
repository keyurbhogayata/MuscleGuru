import { Link } from 'react-router-dom';
import { EXERCISES, V1_TARGET_EXERCISE_COUNT } from '../../data/exercises';

interface FooterProps {
  onOpenWelcome: () => void;
}

export function Footer({ onOpenWelcome }: FooterProps) {
  return (
    <footer className="border-t border-line bg-surface/85 px-4 py-3.5 font-mono text-[11px] text-ink-subtle no-print">
      <div className="max-w-[1160px] mx-auto flex items-center justify-between gap-2.5 flex-wrap">
        <span>
          MuscleGuru • {EXERCISES.length >= V1_TARGET_EXERCISE_COUNT ? `${EXERCISES.length} guides live` : `${EXERCISES.length} of ${V1_TARGET_EXERCISE_COUNT} v1 guides live`} • Free forever • No login • No videos
        </span>
        <span className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenWelcome}
            className="text-ink-muted underline cursor-pointer hover:text-ink"
          >
            Show Welcome Guide
          </button>
          <Link to="/about" className="text-ink-muted underline hover:text-ink">
            Methodology &amp; Sources
          </Link>
        </span>
      </div>
    </footer>
  );
}
