import type { Difficulty, Equipment, Exercise, ExerciseCategory, MuscleId } from '../types/exercise';
import { getExercisesForMuscle, matchesCategory, type MuscleExerciseMatches } from '../lib/muscleTree';
import { MUSCLES } from './muscles';
import { CHEST_EXERCISES } from './exercises/chest';
import { BACK_EXERCISES } from './exercises/back';
import { SHOULDERS_EXERCISES } from './exercises/shoulders';
import { ARMS_EXERCISES } from './exercises/arms';
import { CORE_EXERCISES } from './exercises/core';
import { LEGS_EXERCISES } from './exercises/legs';

export const V1_TARGET_EXERCISE_COUNT = 24;

export const EXERCISES: Exercise[] = [
  ...CHEST_EXERCISES,
  ...BACK_EXERCISES,
  ...SHOULDERS_EXERCISES,
  ...ARMS_EXERCISES,
  ...CORE_EXERCISES,
  ...LEGS_EXERCISES,
];

export function getExerciseBySlug(slug: string): Exercise | undefined {
  return EXERCISES.find((ex) => ex.slug === slug);
}

const MATCHES_CACHE = new Map<string, MuscleExerciseMatches<Exercise>>();

/**
 * Returns subtree-aware primary, secondary (including stabilizers), and combined
 * exercise matches for a muscle ID, memoized by muscle, equipment, difficulty, and category.
 */
export function getMuscleExerciseMatches(
  muscleId: MuscleId,
  equipment: 'all' | Equipment = 'all',
  difficulty: 'all' | Difficulty = 'all',
  category: 'all' | ExerciseCategory = 'all',
): MuscleExerciseMatches<Exercise> {
  const key = `${muscleId}|${equipment}|${difficulty}|${category}`;
  const cached = MATCHES_CACHE.get(key);
  if (cached) return cached;

  const raw = getExercisesForMuscle(muscleId, EXERCISES, MUSCLES, {
    equipment,
    difficulty,
    category,
  });
  const matches: MuscleExerciseMatches<Exercise> = Object.freeze({
    primary: Object.freeze(raw.primary),
    secondary: Object.freeze(raw.secondary),
    all: Object.freeze(raw.all),
  });
  MATCHES_CACHE.set(key, matches);
  return matches;
}

/**
 * Counts exercises matching a muscle (primary-only for v1 parity), or all
 * exercises when `muscleId` is `'all'`.
 */
export function countExercisesForMuscle(
  muscleId: MuscleId | 'all',
  equipment: 'all' | Equipment,
  category: 'all' | ExerciseCategory = 'all',
): number {
  if (muscleId === 'all') {
    return EXERCISES.filter(
      (ex) => (equipment === 'all' || ex.equipment === equipment) && matchesCategory(ex, category),
    ).length;
  }
  return getMuscleExerciseMatches(muscleId, equipment, 'all', category).primary.length;
}

/**
 * Counts non-primary exercises matching a muscle; includes BOTH `'secondary'`
 * and `'stabilizer'` activation roles.
 */
export function countSecondaryExercisesForMuscle(
  muscleId: MuscleId,
  equipment: 'all' | Equipment = 'all',
  category: 'all' | ExerciseCategory = 'all',
): number {
  return getMuscleExerciseMatches(muscleId, equipment, 'all', category).secondary.length;
}

/**
 * Counts exercises matching a category (primary or secondaryCategories) and optional equipment filter.
 */
export function countExercisesForCategory(
  category: 'all' | ExerciseCategory,
  equipment: 'all' | Equipment = 'all',
): number {
  return EXERCISES.filter(
    (ex) => matchesCategory(ex, category) && (equipment === 'all' || ex.equipment === equipment),
  ).length;
}

/**
 * Counts exercises matching an equipment filter and optional category filter.
 */
export function countExercisesForEquipment(
  equipment: 'all' | Equipment,
  category: 'all' | ExerciseCategory = 'all',
): number {
  return EXERCISES.filter(
    (ex) => (equipment === 'all' || ex.equipment === equipment) && matchesCategory(ex, category),
  ).length;
}
