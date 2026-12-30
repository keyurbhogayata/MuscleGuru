import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { MORE_CATEGORY_OPTIONS, PRIMARY_CATEGORY_OPTIONS } from '../../data/muscles';
import type { ExerciseCategory } from '../../types/exercise';

interface CategoryFilterBarProps {
  value: 'all' | ExerciseCategory;
  onChange: (next: 'all' | ExerciseCategory) => void;
  getCount?: (category: 'all' | ExerciseCategory) => number;
  compact?: boolean;
}

const POPOVER_WIDTH = 220;
const VIEWPORT_PADDING = 12;

export function CategoryFilterBar({
  value,
  onChange,
  getCount,
  compact = false,
}: CategoryFilterBarProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [popoverLeft, setPopoverLeft] = useState(0);
  const moreContainerRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeMore = MORE_CATEGORY_OPTIONS.find((opt) => opt.id === value);
  const activeMoreCount = activeMore && getCount ? getCount(activeMore.id) : undefined;

  const sizeClass = compact ? 'px-2 py-0.5 text-[11px] sm:text-xs' : 'px-2.5 py-1 text-xs';
  const gapClass = compact ? 'gap-1' : 'gap-1.5';

  useLayoutEffect(() => {
    if (!moreOpen) return;

    function updatePosition() {
      const container = moreContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const popoverWidth = Math.min(POPOVER_WIDTH, window.innerWidth - VIEWPORT_PADDING * 2);
      const preferredLeft =
        rect.left + popoverWidth > window.innerWidth - VIEWPORT_PADDING
          ? rect.right - popoverWidth
          : rect.left;
      const maxLeft = Math.max(VIEWPORT_PADDING, window.innerWidth - VIEWPORT_PADDING - popoverWidth);
      const clampedLeft = Math.max(VIEWPORT_PADDING, Math.min(preferredLeft, maxLeft));
      setPopoverLeft(clampedLeft - rect.left);
    }

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('resize', updatePosition);
    };
  }, [moreOpen]);

  useEffect(() => {
    if (!moreOpen) return;

    const activeIdx = MORE_CATEGORY_OPTIONS.findIndex((opt) => opt.id === value);
    const targetIdx = activeIdx >= 0 ? activeIdx : 0;
    const rafId = requestAnimationFrame(() => {
      itemRefs.current[targetIdx]?.focus();
    });

    function handlePointerDown(event: PointerEvent) {
      if (moreContainerRef.current && !moreContainerRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }

    function handleFocusIn(event: FocusEvent) {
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

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [moreOpen, value]);

  function handleMenuKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const count = MORE_CATEGORY_OPTIONS.length;
    if (count === 0) return;

    const currentIndex = itemRefs.current.findIndex((el) => el === document.activeElement);
    let nextIndex: number | null = null;

    if (event.key === 'ArrowDown') {
      nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % count;
    } else if (event.key === 'ArrowUp') {
      nextIndex = currentIndex === -1 ? count - 1 : (currentIndex - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      itemRefs.current[nextIndex]?.focus();
    }
  }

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
                  ? 'bg-surface border-dashed border-line-strong text-ink-muted hover:border-ink hover:text-ink'
                  : 'bg-surface border-line-strong text-ink-muted hover:border-ink hover:text-ink'
            }`}
          >
            {opt.label}
            {count !== undefined && (
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  active ? 'text-ink-inverse/80' : 'text-ink-muted'
                }`}
              >
                ({count})
              </span>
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
              ? `More categories (${activeMore.label}${
                  activeMoreCount !== undefined ? `, ${activeMoreCount}` : ''
                } selected)`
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
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    activeMore ? 'text-ink-inverse/80' : 'text-ink-muted'
                  }`}
                >
                  ({activeMoreCount})
                </span>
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
            onKeyDown={handleMenuKeyDown}
            style={{ left: popoverLeft }}
            className="absolute top-full mt-1.5 z-30 w-[220px] max-w-[calc(100vw-1.5rem)] rounded-lg border border-line-strong bg-surface p-1 shadow-md flex flex-col gap-0.5"
          >
            {MORE_CATEGORY_OPTIONS.map((opt, idx) => {
              const count = getCount?.(opt.id);
              const active = value === opt.id;
              return (
                <button
                  key={opt.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  tabIndex={-1}
                  onClick={() => {
                    onChange(opt.id);
                    setMoreOpen(false);
                    moreButtonRef.current?.focus();
                  }}
                  className={`w-full text-left rounded-md px-2.5 py-1.5 border transition cursor-pointer flex items-start justify-between gap-2 ${
                    active
                      ? 'bg-ink border-ink text-ink-inverse'
                      : count === 0
                        ? 'bg-surface border-dashed border-line-strong text-ink-muted hover:border-ink hover:bg-surface-muted'
                        : 'border-transparent text-ink hover:bg-surface-muted'
                  }`}
                >
                  <span>
                    <span
                      className={`block text-xs font-semibold leading-tight ${
                        active ? 'text-ink-inverse' : 'text-ink'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span
                      className={`block text-[11px] leading-snug mt-0.5 ${
                        active ? 'text-ink-inverse/80' : 'text-ink-muted'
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
