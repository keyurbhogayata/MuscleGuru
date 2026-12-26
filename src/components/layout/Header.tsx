import { Link, NavLink } from 'react-router-dom';
import { EXERCISES } from '../../data/exercises';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-[58px] bg-white/95 backdrop-blur-sm border-b border-line no-print">
      <div className="max-w-[1320px] h-full mx-auto px-2.5 sm:px-5 flex items-center justify-between gap-2 sm:gap-3.5">
        <Link
          to="/"
          aria-label="MuscleGuru Home"
          className="inline-flex items-center gap-1.5 sm:gap-2.5 font-bold text-[15px] sm:text-[18px] tracking-tight whitespace-nowrap text-ink shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-[25px] h-[25px] sm:w-7 sm:h-7 rounded-[7px] border-[1.5px] border-ink bg-surface grid place-items-center shadow-[2px_2px_0_#0f172a]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="5" r="2.5" />
              <path d="M5 10h14M12 7.5v8M9 21l3-5.5 3 5.5" />
            </svg>
          </span>
          <span>MuscleGuru</span>
        </Link>

        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Open search modal"
          className="flex-1 min-w-0 max-w-[420px] h-[34px] sm:h-9 px-2.5 sm:px-3 flex items-center justify-between gap-2 bg-surface-muted border border-line rounded-full text-ink-subtle text-[13px] cursor-pointer hover:border-line-strong hover:bg-surface transition"
        >
          <span className="flex items-center gap-2 min-w-0 overflow-hidden whitespace-nowrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="shrink-0">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="hidden sm:inline truncate">Search exercise, muscle, or equipment...</span>
            <span className="sm:hidden truncate">Search...</span>
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] px-1.5 py-0.5 border border-line-strong rounded bg-surface text-ink-muted shrink-0">
            /
          </span>
        </button>

        <nav className="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-label="Primary navigation">
          <NavLink
            to="/exercises"
            className={({ isActive }) =>
              `px-2 sm:px-2.5 py-1.5 rounded-md text-xs sm:text-[13px] font-semibold whitespace-nowrap border transition ${
                isActive
                  ? 'text-ink bg-surface border-line-strong'
                  : 'text-ink-muted border-transparent hover:text-ink hover:bg-surface-muted'
              }`
            }
          >
            Exercises ({EXERCISES.length})
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hidden sm:inline-block px-2.5 py-1.5 rounded-md text-[13px] font-semibold whitespace-nowrap border transition ${
                isActive
                  ? 'text-ink bg-surface border-line-strong'
                  : 'text-ink-muted border-transparent hover:text-ink hover:bg-surface-muted'
              }`
            }
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
