import type { Equipment, Exercise, MuscleId } from '../types/exercise';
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

export function countExercisesForMuscle(muscleId: MuscleId | 'all', equipment: 'all' | Equipment): number {
  return EXERCISES.filter(
    (ex) =>
      (muscleId === 'all' || ex.primaryMuscle === muscleId) &&
      (equipment === 'all' || ex.equipment === equipment),
  ).length;
}
