import { useEffect, useRef, useState } from 'react';
import { MORE_CATEGORY_OPTIONS, PRIMARY_CATEGORY_OPTIONS } from '../../data/muscles';
import type { ExerciseCategory } from '../../types/exercise';

interface CategoryFilterBarProps {
  value: 'all' | ExerciseCategory;
  onChange: (next: 'all' | ExerciseCategory) => void;
  getCount?: (category: 'all' | ExerciseCategory) => number;
  compact?: boolean;
}

export function CategoryFilterBar({
  value,
  onChange,
  getCount,
  compact = false,
}: CategoryFilterBarProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const moreContainerRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  const activeMore = MORE_CATEGORY_OPTIONS.find((opt) => opt.id === value);
  const activeMoreCount = activeMore && getCount ? getCount(activeMore.id) : undefined;

  const sizeClass = compact ? 'px-2 py-0.5 text-[11px] sm:text-xs' : 'px-2.5 py-1 text-xs';
  const gapClass = compact ? 'gap-1' : 'gap-1.5';

  useEffect(() => {
    if (!moreOpen) return;

    function handleMouseDown(event: MouseEvent) {
      if (moreContainerRef.current && !moreContainerRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    }

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [moreOpen]);

  return (
    <div
      className={`inline-flex items-center flex-wrap ${gapClass}`}
      role="group"
      aria-label="Category filter"
    >
      {PRIMARY_CATEGORY_OPTIONS.map((opt) => {
        const count = getCount?.(opt.id);
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => {
              onChange(opt.id);
              setMoreOpen(false);
            }}
            className={`inline-flex items-center gap-1 rounded-full border font-medium whitespace-nowrap cursor-pointer transition ${sizeClass} ${
              active
                ? 'bg-ink border-ink text-ink-inverse'
                : count === 0
                  ? 'bg-surface border-dashed border-line-strong text-ink-muted opacity-55 hover:opacity-90'
                  : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            {opt.label}
            {count !== undefined && (
              <span className="font-mono text-[10px] opacity-75">({count})</span>
            )}
          </button>
        );
      })}

      <div ref={moreContainerRef} className="relative">
        <button
          ref={moreButtonRef}
          type="button"
          aria-expanded={moreOpen}
          aria-haspopup="menu"
          aria-label={
            activeMore
              ? `More categories (${activeMore.label} selected)`
              : 'More categories'
          }
          onClick={() => setMoreOpen((prev) => !prev)}
          className={`inline-flex items-center gap-1 rounded-full border font-medium whitespace-nowrap cursor-pointer transition ${sizeClass} ${
            activeMore
              ? 'bg-ink border-ink text-ink-inverse'
              : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
          }`}
        >
          {activeMore ? (
            <>
              {activeMore.label}
              {activeMoreCount !== undefined && (
                <span className="font-mono text-[10px] opacity-75">({activeMoreCount})</span>
              )}
            </>
          ) : (
            '⋯'
          )}
        </button>

        {moreOpen && (
          <div
            role="menu"
            aria-label="More categories"
            className="absolute right-0 sm:left-0 sm:right-auto top-full mt-1.5 z-30 min-w-[220px] rounded-lg border border-line-strong bg-surface p-1 shadow-md flex flex-col gap-0.5"
          >
            {MORE_CATEGORY_OPTIONS.map((opt) => {
              const count = getCount?.(opt.id);
              const active = value === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    onChange(opt.id);
                    setMoreOpen(false);
                  }}
                  className={`w-full text-left rounded-md px-2.5 py-1.5 border transition cursor-pointer flex items-start justify-between gap-2 ${
                    active
                      ? 'bg-ink border-ink text-ink-inverse'
                      : count === 0
                        ? 'bg-surface border-dashed border-line-strong text-ink-muted opacity-55 hover:opacity-90 hover:bg-surface-muted'
                        : 'border-transparent text-ink hover:bg-surface-muted'
                  }`}
                >
                  <span>
                    <span className="block text-xs font-semibold leading-tight">{opt.label}</span>
                    <span
                      className={`block text-[11px] leading-snug mt-0.5 ${
                        active ? 'text-ink-inverse/80' : 'text-ink-subtle'
                      }`}
                    >
                      {opt.hint}
                    </span>
                  </span>
                  {count !== undefined && (
                    <span
                      className={`font-mono text-[10px] tabular-nums shrink-0 mt-0.5 ${
                        active ? 'text-ink-inverse/80' : 'text-ink-muted'
                      }`}
                    >
                      ({count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
