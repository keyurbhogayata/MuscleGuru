import type {
  BodyMapLayerSpec,
  BodyView,
  Difficulty,
  Equipment,
  ExerciseCategory,
  MapLayer,
  MuscleRole,
} from '../types/exercise';

export interface MuscleNodeLike {
  id: string;
  parentMuscleId?: string;
  views?: readonly BodyView[];
  mapLayer?: MapLayer;
  layers?: readonly MapLayer[];
}

const ROLE_PRIORITY: Record<MuscleRole, number> = {
  primary: 3,
  secondary: 2,
  stabilizer: 1,
};

export interface MuscleExerciseLike {
  slug: string;
  category?: ExerciseCategory;
  secondaryCategories?: readonly ExerciseCategory[];
  primaryMuscle: string;
  equipment: Equipment;
  difficulty: Difficulty;
  activations: readonly { muscleId: string; role: MuscleRole }[];
}

export interface ExerciseMatchOptions {
  equipment?: 'all' | Equipment;
  difficulty?: 'all' | Difficulty;
  category?: 'all' | ExerciseCategory;
}

export function matchesCategory(
  exercise: Pick<MuscleExerciseLike, 'category' | 'secondaryCategories'>,
  category: 'all' | ExerciseCategory,
): boolean {
  if (category === 'all') return true;
  return exercise.category === category || (exercise.secondaryCategories?.includes(category) ?? false);
}

export interface MuscleExerciseMatches<TExercise extends MuscleExerciseLike> {
  readonly primary: readonly TExercise[];
  readonly secondary: readonly TExercise[];
  readonly all: readonly TExercise[];
}

export function buildMuscleIndex<T extends MuscleNodeLike>(muscles: readonly T[]): Map<string, T> {
  const index = new Map<string, T>();
  for (const muscle of muscles) {
    index.set(muscle.id, muscle);
  }
  return index;
}

function getAncestorsFromIndex<T extends MuscleNodeLike>(muscleId: string, index: Map<string, T>): T[] {
  const start = index.get(muscleId);
  if (!start) return [];

  const ancestors: T[] = [];
  const visited = new Set<string>([muscleId]);
  let parentId = start.parentMuscleId;

  while (parentId && !visited.has(parentId)) {
    const parent = index.get(parentId);
    if (!parent) break;
    ancestors.push(parent);
    visited.add(parent.id);
    parentId = parent.parentMuscleId;
  }

  return ancestors;
}

export function getAncestors<T extends MuscleNodeLike>(muscleId: string, muscles: readonly T[]): T[] {
  return getAncestorsFromIndex(muscleId, buildMuscleIndex(muscles));
}

export function getDescendants<T extends MuscleNodeLike>(muscleId: string, muscles: readonly T[]): T[] {
  const childrenByParent = new Map<string, T[]>();
  for (const muscle of muscles) {
    if (!muscle.parentMuscleId) continue;
    const list = childrenByParent.get(muscle.parentMuscleId) ?? [];
    list.push(muscle);
    childrenByParent.set(muscle.parentMuscleId, list);
  }

  const descendants: T[] = [];
  const visited = new Set<string>([muscleId]);
  const queue: string[] = [muscleId];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    const children = childrenByParent.get(currentId) ?? [];
    for (const child of children) {
      if (visited.has(child.id)) continue;
      visited.add(child.id);
      descendants.push(child);
      queue.push(child.id);
    }
  }

  return descendants;
}

export function getSubtreeIds<T extends MuscleNodeLike>(muscleId: string, muscles: readonly T[]): Set<string> {
  const ids = new Set<string>([muscleId]);
  for (const desc of getDescendants(muscleId, muscles)) {
    ids.add(desc.id);
  }
  return ids;
}

export function muscleAppearsOnLayer<T extends MuscleNodeLike>(muscle: T, layer: MapLayer): boolean {
  if (muscle.layers && muscle.layers.length > 0) {
    return muscle.layers.includes(layer);
  }
  return muscle.mapLayer === layer;
}

export function resolveRoleMapForLayer<T extends MuscleNodeLike>(
  activations: readonly { muscleId: string; role: MuscleRole }[],
  targetLayer: MapLayer,
  muscles: readonly T[],
): Partial<Record<string, MuscleRole>> {
  const index = buildMuscleIndex(muscles);
  const roles: Partial<Record<string, MuscleRole>> = {};

  const assign = (muscleId: string, role: MuscleRole) => {
    const existing = Object.hasOwn(roles, muscleId) ? roles[muscleId] : undefined;
    if (!existing || ROLE_PRIORITY[role] > ROLE_PRIORITY[existing]) {
      roles[muscleId] = role;
    }
  };

  for (const act of activations) {
    const node = index.get(act.muscleId);
    if (!node) continue;

    if (muscleAppearsOnLayer(node, targetLayer)) {
      assign(node.id, act.role);
      continue;
    }

    for (const ancestor of getAncestorsFromIndex(node.id, index)) {
      if (muscleAppearsOnLayer(ancestor, targetLayer)) {
        assign(ancestor.id, act.role);
        break;
      }
    }
  }

  return roles;
}

export function getExercisesForMuscle<TExercise extends MuscleExerciseLike, TMuscle extends MuscleNodeLike>(
  muscleId: string,
  exercises: readonly TExercise[],
  muscles: readonly TMuscle[],
  options: ExerciseMatchOptions = {},
): MuscleExerciseMatches<TExercise> {
  const { equipment = 'all', difficulty = 'all', category = 'all' } = options;
  const subtree = getSubtreeIds(muscleId, muscles);

  const primaryBySlug = new Map<string, TExercise>();
  const secondaryBySlug = new Map<string, TExercise>();

  for (const ex of exercises) {
    if (!matchesCategory(ex, category)) continue;
    if (equipment !== 'all' && ex.equipment !== equipment) continue;
    if (difficulty !== 'all' && ex.difficulty !== difficulty) continue;

    const isPrimary =
      subtree.has(ex.primaryMuscle) ||
      ex.activations.some((act) => act.role === 'primary' && subtree.has(act.muscleId));

    if (isPrimary) {
      if (!primaryBySlug.has(ex.slug)) {
        primaryBySlug.set(ex.slug, ex);
      }
      secondaryBySlug.delete(ex.slug);
      continue;
    }

    const isSecondaryOrStabilizer = ex.activations.some(
      (act) => (act.role === 'secondary' || act.role === 'stabilizer') && subtree.has(act.muscleId),
    );

    if (isSecondaryOrStabilizer && !primaryBySlug.has(ex.slug) && !secondaryBySlug.has(ex.slug)) {
      secondaryBySlug.set(ex.slug, ex);
    }
  }

  const primary = [...primaryBySlug.values()];
  const secondary = [...secondaryBySlug.values()];
  return {
    primary,
    secondary,
    all: [...primary, ...secondary],
  };
}

export function validateMuscleTree<T extends MuscleNodeLike>(muscles: readonly T[]): string[] {
  const errors: string[] = [];
  const index = new Map<string, T>();

  for (const muscle of muscles) {
    if (index.has(muscle.id)) {
      errors.push(`Duplicate muscle id: ${muscle.id}`);
    } else {
      index.set(muscle.id, muscle);
    }

    if (muscle.views && muscle.views.length === 0) {
      errors.push(`Muscle "${muscle.id}" must declare at least one view`);
    }

    if (muscle.layers && muscle.layers.length === 0) {
      errors.push(`Muscle "${muscle.id}" must declare at least one layer when layers is provided`);
    }
  }

  for (const muscle of index.values()) {
    if (!muscle.parentMuscleId) continue;

    if (muscle.parentMuscleId === muscle.id) {
      errors.push(`Muscle "${muscle.id}" parentMuscleId cannot reference itself`);
      continue;
    }

    if (!index.has(muscle.parentMuscleId)) {
      errors.push(`Muscle "${muscle.id}" has broken parentMuscleId "${muscle.parentMuscleId}"`);
      continue;
    }

    const path = new Set<string>([muscle.id]);
    let current = muscle.parentMuscleId;
    while (current) {
      if (path.has(current)) {
        errors.push(`Cycle detected in muscle tree involving "${muscle.id}" -> "${current}"`);
        break;
      }
      path.add(current);
      current = index.get(current)?.parentMuscleId ?? '';
    }
  }

  return errors;
}

export function validateBodyMapLayer<T extends MuscleNodeLike>(
  spec: BodyMapLayerSpec,
  muscles: readonly T[],
): string[] {
  const errors: string[] = [];
  const index = buildMuscleIndex(muscles);
  const views: BodyView[] = ['front', 'back'];
  const seenRegionIds = new Set<string>();

  for (const view of views) {
    const viewSpec = spec.views[view];
    const presentMuscleIds = new Set<string>();

    for (const item of viewSpec.silhouette) {
      if (item.shape.kind === 'path' && item.shape.d.trim().length === 0) {
        errors.push(`Silhouette in ${spec.layer}/${view} has an empty path "d" attribute`);
      }
    }

    for (const region of viewSpec.regions) {
      if (seenRegionIds.has(region.regionId)) {
        errors.push(`Duplicate regionId "${region.regionId}" in ${spec.layer}/${view}`);
      } else {
        seenRegionIds.add(region.regionId);
      }

      if (region.shapes.length === 0) {
        errors.push(`Region "${region.regionId}" in ${spec.layer}/${view} has no shapes`);
      }

      for (const shape of region.shapes) {
        if (shape.kind === 'path' && shape.d.trim().length === 0) {
          errors.push(`Region "${region.regionId}" in ${spec.layer}/${view} has an empty path "d" attribute`);
        }
      }

      for (const line of region.detailLines ?? []) {
        if (line.kind === 'path' && line.d.trim().length === 0) {
          errors.push(`Region "${region.regionId}" detailLines in ${spec.layer}/${view} has an empty path "d" attribute`);
        }
      }

      const muscle = index.get(region.muscleId);
      if (!muscle) {
        errors.push(`Region "${region.regionId}" in ${spec.layer}/${view} references unknown muscleId "${region.muscleId}"`);
        continue;
      }

      presentMuscleIds.add(region.muscleId);
      if (!muscleAppearsOnLayer(muscle, spec.layer)) {
        errors.push(`Layer ${spec.layer}/${view} unexpectedly renders "${region.muscleId}" (not on layer "${spec.layer}")`);
      }
      if (muscle.views && !muscle.views.includes(view)) {
        errors.push(
          `Layer ${spec.layer}/${view} unexpectedly renders "${region.muscleId}" (declared views: ${muscle.views.join(', ')})`,
        );
      }
    }

    for (const muscle of muscles) {
      if (!muscleAppearsOnLayer(muscle, spec.layer)) continue;
      if (muscle.views?.includes(view) && !presentMuscleIds.has(muscle.id)) {
        errors.push(`Layer ${spec.layer}/${view} is missing expected region for "${muscle.id}"`);
      }
    }
  }

  return errors;
}
