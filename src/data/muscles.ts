import type { Equipment, MuscleDefinition, MuscleId, MuscleMapLayer } from '../types/exercise';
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
  { id: 'detailed', label: 'Advanced', available: false, hint: '38 muscles — coming soon' },
];

export const EQUIPMENT_OPTIONS: { id: 'all' | Equipment; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bodyweight', label: 'Bodyweight' },
  { id: 'dumbbells', label: 'Dumbbells' },
  { id: 'barbell', label: 'Barbell' },
  { id: 'cable', label: 'Cable' },
  { id: 'machine', label: 'Machine' },
];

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
