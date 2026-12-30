import type { Equipment, ExerciseCategory, MuscleDefinition, MuscleId, MuscleMapLayer } from '../types/exercise';
import { DETAILED_MUSCLES } from './muscles/detailed.ts';
import { INTERMEDIATE_MUSCLES } from './muscles/intermediate.ts';
import { STANDARD_MUSCLES } from './muscles/standard.ts';

export { DETAILED_MUSCLES, INTERMEDIATE_MUSCLES, STANDARD_MUSCLES };

export const MAP_LAYER_OPTIONS: {
  id: MuscleMapLayer;
  label: string;
  available: boolean;
  hint: string;
}[] = [
  { id: 'standard', label: 'Basic', available: true, hint: '12 major muscle groups' },
  { id: 'intermediate', label: 'Intermediate', available: true, hint: '26 sub-groups' },
  { id: 'detailed', label: 'Advanced', available: true, hint: '38 muscles' },
];

export const PRIMARY_CATEGORY_OPTIONS: { id: 'all' | ExerciseCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'strength', label: 'Strength' },
  { id: 'warm-up', label: 'Warm-Up' },
  { id: 'stretch', label: 'Stretches' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'yoga', label: 'Yoga' },
];

export const MORE_CATEGORY_OPTIONS: { id: ExerciseCategory; label: string; hint: string }[] = [
  { id: 'recovery', label: 'Recovery', hint: 'Down-regulation & gentle restore' },
  { id: 'pilates', label: 'Pilates', hint: 'Core control & low-impact flow' },
  { id: 'mobility', label: 'Mobility', hint: 'End-range joint control drills' },
];

export const ALL_CATEGORY_OPTIONS: { id: 'all' | ExerciseCategory; label: string; hint?: string }[] = [
  ...PRIMARY_CATEGORY_OPTIONS,
  ...MORE_CATEGORY_OPTIONS,
];

export const EQUIPMENT_OPTIONS: { id: 'all' | Equipment; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bodyweight', label: 'Bodyweight' },
  { id: 'dumbbells', label: 'Dumbbells' },
  { id: 'barbell', label: 'Barbell' },
  { id: 'cable', label: 'Cable' },
  { id: 'machine', label: 'Machine' },
  { id: 'kettlebells', label: 'Kettlebells' },
  { id: 'smith-machine', label: 'Smith Machine' },
  { id: 'resistance-band', label: 'Resistance Band' },
];

const CATEGORY_LABEL_MAP = new Map(ALL_CATEGORY_OPTIONS.map((option) => [option.id, option.label]));
const EQUIPMENT_LABEL_MAP = new Map(EQUIPMENT_OPTIONS.map((option) => [option.id, option.label]));

export function getCategoryLabel(category: 'all' | ExerciseCategory): string {
  return CATEGORY_LABEL_MAP.get(category) ?? category;
}

export function getEquipmentLabel(equipment: 'all' | Equipment): string {
  return EQUIPMENT_LABEL_MAP.get(equipment) ?? equipment;
}

export const MUSCLES: MuscleDefinition[] = [
  ...STANDARD_MUSCLES,
  ...INTERMEDIATE_MUSCLES,
  ...DETAILED_MUSCLES,
];

export const MUSCLE_MAP: Record<MuscleId, MuscleDefinition> = MUSCLES.reduce(
  (acc, muscle) => {
    acc[muscle.id] = muscle;
    return acc;
  },
  {} as Record<MuscleId, MuscleDefinition>,
);

export const PLANNED_BATCH_EXERCISES: Partial<Record<MuscleId, string[]>> = {};
