import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MUSCLE_MAP, MUSCLES, getCategoryLabel, getEquipmentLabel } from '../../data/muscles';
import { EXERCISES, getMuscleExerciseMatches } from '../../data/exercises';
import { getAncestors } from '../../lib/muscleTree';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchItem {
  type: 'muscle' | 'exercise';
  label: string;
  meta: string;
  to: string;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const { muscleItems, exerciseItems, allItems } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedMuscles = q
      ? MUSCLES.flatMap((m) => {
          const nameLower = m.name.toLowerCase();
          const latinLower = m.latinName.toLowerCase();
          const parent = m.parentMuscleId ? MUSCLE_MAP[m.parentMuscleId] : undefined;
          const parentLower = parent?.name.toLowerCase() ?? '';
          let score = -1;
          if (nameLower === q) score = 0;
          else if (nameLower.startsWith(q)) score = 1;
          else if (nameLower.includes(q)) score = 2;
          else if (parentLower.includes(q)) score = 3;
          else if (latinLower.includes(q)) score = 4;
          return score >= 0 ? [{ muscle: m, score }] : [];
        }).sort((a, b) => {
          if (a.score !== b.score) return a.score - b.score;
          const layerRankA = a.muscle.mapLayer === 'standard' ? 0 : 1;
          const layerRankB = b.muscle.mapLayer === 'standard' ? 0 : 1;
          if (layerRankA !== layerRankB) return layerRankA - layerRankB;
          return a.muscle.name.localeCompare(b.muscle.name);
        })
      : MUSCLES.map((m) => ({ muscle: m, score: 0 }));

    const muscles: SearchItem[] = matchedMuscles
      .slice(0, q ? 8 : 4)
      .map(({ muscle: m }) => {
        const matches = getMuscleExerciseMatches(m.id, 'all');
        const primaryCount = matches.primary.length;
        const secondaryCount = matches.secondary.length;
        const countLabel =
          primaryCount > 0
            ? `${primaryCount} guide${primaryCount === 1 ? '' : 's'}`
            : secondaryCount > 0
              ? `${secondaryCount} secondary`
              : '0 guides yet';
        const parent = m.parentMuscleId ? MUSCLE_MAP[m.parentMuscleId] : undefined;
        return {
          type: 'muscle',
          label: m.name,
          meta: parent ? `${parent.name} • ${countLabel}` : countLabel,
          to: `/muscles/${m.id}`,
        };
      });

    const exercises: SearchItem[] = EXERCISES.filter((ex) => {
      if (!q) return true;
      const primary = MUSCLE_MAP[ex.primaryMuscle];
      const equipmentLabel = getEquipmentLabel(ex.equipment).toLowerCase();
      const categoryLabel = getCategoryLabel(ex.category).toLowerCase();
      return (
        ex.name.toLowerCase().includes(q) ||
        ex.altNames.some((a) => a.toLowerCase().includes(q)) ||
        ex.equipment.includes(q) ||
        equipmentLabel.includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        categoryLabel.includes(q) ||
        (ex.secondaryCategories?.some(
          (c) => c.toLowerCase().includes(q) || getCategoryLabel(c).toLowerCase().includes(q),
        ) ??
          false) ||
        ex.difficulty.includes(q) ||
        primary.name.toLowerCase().includes(q) ||
        getAncestors(ex.primaryMuscle, MUSCLES).some((a) => a.name.toLowerCase().includes(q))
      );
    }).map((ex) => {
      const primaryName = MUSCLE_MAP[ex.primaryMuscle].name;
      const equipmentLabel = getEquipmentLabel(ex.equipment);
      const meta =
        ex.category !== 'strength'
          ? `${primaryName} • ${getCategoryLabel(ex.category)} • ${equipmentLabel}`
          : `${primaryName} • ${equipmentLabel}`;
      return {
        type: 'exercise',
        label: ex.name,
        meta,
        to: `/exercises/${ex.slug}`,
      };
    });

    return { muscleItems: muscles, exerciseItems: exercises, allItems: [...muscles, ...exercises] };
  }, [query]);

  useEffect(() => {
    if (selectedIdx >= allItems.length) {
      setSelectedIdx(0);
    }
  }, [allItems.length, selectedIdx]);

  if (!open) return null;

  const pick = (item: SearchItem) => {
    onClose();
    navigate(item.to);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 dark:bg-black/65 backdrop-blur-[3px] flex items-start justify-center pt-[10vh] p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search MuscleGuru"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[580px] bg-surface border-[1.5px] border-ink rounded-[14px] shadow-[0_24px_60px_rgba(15,23,42,0.18),6px_6px_0_rgba(15,23,42,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55),6px_6px_0_rgba(0,0,0,0.45)] overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-line">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-ink-subtle shrink-0">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx((i) => (i + 1) % Math.max(1, allItems.length));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx((i) => (i - 1 + Math.max(1, allItems.length)) % Math.max(1, allItems.length));
              } else if (e.key === 'Enter' && allItems[selectedIdx]) {
                e.preventDefault();
                pick(allItems[selectedIdx]);
              }
            }}
            placeholder="Search exercises, muscles, or equipment (e.g. squat, chest, row)..."
            className="flex-1 bg-transparent border-0 outline-none text-[15px] text-ink placeholder:text-ink-subtle"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-7 h-7 rounded-md border border-line-strong bg-surface font-mono font-bold text-sm cursor-pointer hover:bg-surface-muted"
          >
            ×
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {allItems.length === 0 ? (
            <div className="py-6 text-center text-[13px] text-ink-subtle">
              No muscles or exercises match "<strong>{query}</strong>".
            </div>
          ) : (
            <>
              {muscleItems.length > 0 && (
                <div>
                  <div className="px-2.5 pt-1.5 pb-1 font-mono text-[10px] font-bold tracking-widest uppercase text-ink-subtle">
                    Muscles
                  </div>
                  {muscleItems.map((item, idx) => (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => pick(item)}
                      className={`w-full text-left px-2.5 py-2 rounded-md border flex items-center justify-between gap-2 text-[13px] cursor-pointer ${
                        idx === selectedIdx
                          ? 'bg-surface-muted border-line-strong'
                          : 'border-transparent hover:bg-surface-muted hover:border-line-strong'
                      }`}
                    >
                      <span className="font-medium text-ink">{item.label}</span>
                      <span className="font-mono text-[11px] text-ink-subtle">{item.meta}</span>
                    </button>
                  ))}
                </div>
              )}

              {exerciseItems.length > 0 && (
                <div className={muscleItems.length > 0 ? 'mt-2' : ''}>
                  <div className="px-2.5 pt-1.5 pb-1 font-mono text-[10px] font-bold tracking-widest uppercase text-ink-subtle">
                    {query.trim() ? 'Exercises' : `Live Exercises (${EXERCISES.length})`}
                  </div>
                  {exerciseItems.map((item, i) => {
                    const globalIdx = muscleItems.length + i;
                    return (
                      <button
                        key={item.to}
                        type="button"
                        onClick={() => pick(item)}
                        className={`w-full text-left px-2.5 py-2 rounded-md border flex items-center justify-between gap-2 text-[13px] cursor-pointer ${
                          globalIdx === selectedIdx
                            ? 'bg-surface-muted border-line-strong'
                            : 'border-transparent hover:bg-surface-muted hover:border-line-strong'
                        }`}
                      >
                        <span className="font-semibold text-ink">{item.label}</span>
                        <span className="font-mono text-[11px] text-ink-subtle">{item.meta}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        <div className="px-3.5 py-2 border-t border-line bg-surface-muted font-mono text-[10px] text-ink-subtle flex gap-4">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
