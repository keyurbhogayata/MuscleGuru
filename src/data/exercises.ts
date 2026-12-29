import type { Difficulty, Equipment, Exercise, MuscleId } from '../types/exercise';
import { getExercisesForMuscle, type MuscleExerciseMatches } from '../lib/muscleTree';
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

export function getMuscleExerciseMatches(
  muscleId: MuscleId,
  equipment: 'all' | Equipment = 'all',
  difficulty: 'all' | Difficulty = 'all',
): MuscleExerciseMatches<Exercise> {
  return getExercisesForMuscle(muscleId, EXERCISES, MUSCLES, { equipment, difficulty });
}

export function countExercisesForMuscle(muscleId: MuscleId | 'all', equipment: 'all' | Equipment): number {
  if (muscleId === 'all') {
    return EXERCISES.filter((ex) => equipment === 'all' || ex.equipment === equipment).length;
  }
  return getMuscleExerciseMatches(muscleId, equipment).primary.length;
}

export function countSecondaryExercisesForMuscle(
  muscleId: MuscleId,
  equipment: 'all' | Equipment = 'all',
): number {
  return getMuscleExerciseMatches(muscleId, equipment).secondary.length;
}
