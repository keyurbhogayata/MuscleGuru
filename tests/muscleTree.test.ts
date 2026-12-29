import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getAncestors,
  getDescendants,
  getExercisesForMuscle,
  getSubtreeIds,
  validateBodyMapLayer,
  validateMuscleTree,
} from '../src/lib/muscleTree.ts';
import { MUSCLES } from '../src/data/muscles.ts';
import { STANDARD_BODY_MAP } from '../src/data/body-map/standard.ts';

const SAMPLE_TREE = [
  { id: 'upper-back-lats', views: ['back'] as const, mapLayer: 'standard' as const },
  {
    id: 'traps',
    parentMuscleId: 'upper-back-lats',
    views: ['front', 'back'] as const,
    mapLayer: 'intermediate' as const,
  },
  {
    id: 'upper-traps',
    parentMuscleId: 'traps',
    views: ['front', 'back'] as const,
    mapLayer: 'detailed' as const,
  },
  {
    id: 'lats',
    parentMuscleId: 'upper-back-lats',
    views: ['back'] as const,
    mapLayer: 'intermediate' as const,
  },
  { id: 'shoulders', views: ['front', 'back'] as const, mapLayer: 'standard' as const },
  {
    id: 'lateral-deltoid',
    parentMuscleId: 'shoulders',
    views: ['front', 'back'] as const,
    mapLayer: 'intermediate' as const,
  },
];

const SAMPLE_EXERCISES = [
  {
    slug: 'lat-pulldown',
    primaryMuscle: 'lats',
    equipment: 'cable' as const,
    difficulty: 'beginner' as const,
    activations: [
      { muscleId: 'lats', role: 'primary' as const },
      { muscleId: 'upper-traps', role: 'secondary' as const },
    ],
  },
  {
    slug: 'barbell-shrug',
    primaryMuscle: 'upper-traps',
    equipment: 'barbell' as const,
    difficulty: 'beginner' as const,
    activations: [
      { muscleId: 'upper-traps', role: 'primary' as const },
      { muscleId: 'lats', role: 'stabilizer' as const },
    ],
  },
  {
    slug: 'lateral-raise',
    primaryMuscle: 'lateral-deltoid',
    equipment: 'dumbbells' as const,
    difficulty: 'beginner' as const,
    activations: [
      { muscleId: 'lateral-deltoid', role: 'primary' as const },
      { muscleId: 'upper-traps', role: 'stabilizer' as const },
    ],
  },
];

describe('muscleTree hierarchy helpers', () => {
  it('returns ancestors ordered closest-parent to root', () => {
    const ancestors = getAncestors('upper-traps', SAMPLE_TREE);
    assert.deepEqual(
      ancestors.map((m) => m.id),
      ['traps', 'upper-back-lats'],
    );
    assert.deepEqual(getAncestors('upper-back-lats', SAMPLE_TREE), []);
    assert.deepEqual(getAncestors('missing', SAMPLE_TREE), []);
  });

  it('returns descendants breadth-first and includes self in getSubtreeIds', () => {
    const descendants = getDescendants('upper-back-lats', SAMPLE_TREE);
    assert.deepEqual(
      descendants.map((m) => m.id),
      ['traps', 'lats', 'upper-traps'],
    );
    assert.deepEqual([...getSubtreeIds('traps', SAMPLE_TREE)].sort(), ['traps', 'upper-traps']);
  });

  it('guards against cycles without infinite loops', () => {
    const cyclic = [
      { id: 'a', parentMuscleId: 'b', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'b', parentMuscleId: 'a', views: ['front'] as const, mapLayer: 'standard' as const },
    ];
    assert.deepEqual(
      getAncestors('a', cyclic).map((m) => m.id),
      ['b'],
    );
    assert.deepEqual(
      getDescendants('a', cyclic).map((m) => m.id),
      ['b'],
    );
  });
});

describe('getExercisesForMuscle roll-up & classification', () => {
  it('deduplicates parent roll-ups by slug and lets primary beat secondary/stabilizer', () => {
    const matches = getExercisesForMuscle('upper-back-lats', SAMPLE_EXERCISES, SAMPLE_TREE);
    assert.deepEqual(
      matches.primary.map((e) => e.slug),
      ['lat-pulldown', 'barbell-shrug'],
    );
    assert.deepEqual(
      matches.secondary.map((e) => e.slug),
      ['lateral-raise'],
    );
    assert.deepEqual(
      matches.all.map((e) => e.slug),
      ['lat-pulldown', 'barbell-shrug', 'lateral-raise'],
    );
  });

  it('separates primary and stabilizer matches for a leaf muscle', () => {
    const matches = getExercisesForMuscle('lats', SAMPLE_EXERCISES, SAMPLE_TREE);
    assert.deepEqual(
      matches.primary.map((e) => e.slug),
      ['lat-pulldown'],
    );
    assert.deepEqual(
      matches.secondary.map((e) => e.slug),
      ['barbell-shrug'],
    );
  });

  it('returns secondary/stabilizer matches for a sub-muscle with no primary exercises', () => {
    const tree = [
      ...SAMPLE_TREE,
      {
        id: 'rhomboids',
        parentMuscleId: 'upper-back-lats',
        views: ['back'] as const,
        mapLayer: 'detailed' as const,
      },
    ];
    const exercises = [
      {
        slug: 'seated-row',
        primaryMuscle: 'lats',
        equipment: 'cable' as const,
        difficulty: 'beginner' as const,
        activations: [
          { muscleId: 'lats', role: 'primary' as const },
          { muscleId: 'rhomboids', role: 'secondary' as const },
        ],
      },
      {
        slug: 'face-pull',
        primaryMuscle: 'shoulders',
        equipment: 'cable' as const,
        difficulty: 'beginner' as const,
        activations: [
          { muscleId: 'shoulders', role: 'primary' as const },
          { muscleId: 'rhomboids', role: 'stabilizer' as const },
        ],
      },
    ];
    const matches = getExercisesForMuscle('rhomboids', exercises, tree);
    assert.deepEqual(matches.primary, []);
    assert.deepEqual(
      matches.secondary.map((e) => e.slug),
      ['seated-row', 'face-pull'],
    );
    assert.deepEqual(
      matches.all.map((e) => e.slug),
      ['seated-row', 'face-pull'],
    );
  });

  it('deduplicates duplicate slugs across buckets when secondary precedes primary', () => {
    const exercises = [
      {
        slug: 'row-variant',
        primaryMuscle: 'shoulders',
        equipment: 'cable' as const,
        difficulty: 'beginner' as const,
        activations: [{ muscleId: 'lats', role: 'secondary' as const }],
      },
      {
        slug: 'row-variant',
        primaryMuscle: 'upper-traps',
        equipment: 'cable' as const,
        difficulty: 'beginner' as const,
        activations: [{ muscleId: 'upper-traps', role: 'primary' as const }],
      },
    ];
    const matches = getExercisesForMuscle('upper-back-lats', exercises, SAMPLE_TREE);
    assert.deepEqual(
      matches.primary.map((e) => e.slug),
      ['row-variant'],
    );
    assert.deepEqual(matches.secondary, []);
    assert.deepEqual(
      matches.all.map((e) => e.slug),
      ['row-variant'],
    );
  });

  it('supports equipment and difficulty filters cleanly', () => {
    const filtered = getExercisesForMuscle('upper-back-lats', SAMPLE_EXERCISES, SAMPLE_TREE, {
      equipment: 'dumbbells',
      difficulty: 'beginner',
    });
    assert.deepEqual(filtered.primary, []);
    assert.deepEqual(
      filtered.secondary.map((e) => e.slug),
      ['lateral-raise'],
    );
  });

  it('excludes non-matching exercises when filtering by difficulty', () => {
    const exercises = [
      {
        slug: 'lat-pulldown',
        primaryMuscle: 'lats',
        equipment: 'cable' as const,
        difficulty: 'beginner' as const,
        activations: [{ muscleId: 'lats', role: 'primary' as const }],
      },
      {
        slug: 'weighted-pullup',
        primaryMuscle: 'lats',
        equipment: 'bodyweight' as const,
        difficulty: 'intermediate' as const,
        activations: [{ muscleId: 'lats', role: 'primary' as const }],
      },
    ];
    const intermediate = getExercisesForMuscle('lats', exercises, SAMPLE_TREE, {
      difficulty: 'intermediate',
    });
    assert.deepEqual(
      intermediate.primary.map((e) => e.slug),
      ['weighted-pullup'],
    );
    assert.deepEqual(intermediate.secondary, []);
    assert.deepEqual(
      intermediate.all.map((e) => e.slug),
      ['weighted-pullup'],
    );

    const advanced = getExercisesForMuscle('lats', exercises, SAMPLE_TREE, {
      difficulty: 'advanced',
    });
    assert.deepEqual(advanced.primary, []);
    assert.deepEqual(advanced.secondary, []);
    assert.deepEqual(advanced.all, []);
  });
});

describe('validateMuscleTree', () => {
  it('passes for the real 12-muscle v1 list and valid synthetic hierarchy', () => {
    assert.deepEqual(validateMuscleTree(MUSCLES), []);
    assert.deepEqual(validateMuscleTree(SAMPLE_TREE), []);
  });

  it('catches duplicate IDs, broken parents, self-parents, cycles, and empty views', () => {
    const broken = [
      { id: 'dup', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'dup', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'orphan', parentMuscleId: 'ghost', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'self', parentMuscleId: 'self', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'c1', parentMuscleId: 'c2', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'c2', parentMuscleId: 'c1', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'noview', views: [] as const, mapLayer: 'standard' as const },
    ];
    const errors = validateMuscleTree(broken);
    assert.ok(errors.some((e) => e.includes('Duplicate muscle id: dup')));
    assert.ok(errors.some((e) => e.includes('broken parentMuscleId "ghost"')));
    assert.ok(errors.some((e) => e.includes('cannot reference itself')));
    assert.ok(errors.some((e) => e.includes('Cycle detected')));
    assert.ok(errors.some((e) => e.includes('must declare at least one view')));
  });
});

describe('validateBodyMapLayer', () => {
  it('catches duplicate regionId, unknown muscleId, empty shapes, and view mismatches', () => {
    const testMuscles = [
      { id: 'chest', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'traps', views: ['front', 'back'] as const, mapLayer: 'standard' as const },
    ];
    const invalidSpec = {
      layer: 'standard' as const,
      viewBox: '0 0 340 600',
      views: {
        front: {
          ariaLabel: 'Front',
          silhouette: [],
          regions: [
            { regionId: 'r1', muscleId: 'chest' as const, shapes: [{ kind: 'path' as const, d: 'M0 0' }] },
            { regionId: 'r1', muscleId: 'ghost' as 'chest', shapes: [] },
          ],
        },
        back: {
          ariaLabel: 'Back',
          silhouette: [],
          regions: [
            { regionId: 'b1', muscleId: 'chest' as const, shapes: [{ kind: 'path' as const, d: 'M0 0' }] },
          ],
        },
      },
    };
    const errors = validateBodyMapLayer(invalidSpec, testMuscles);
    assert.ok(errors.some((e) => e.includes('Duplicate regionId "r1"')));
    assert.ok(errors.some((e) => e.includes('unknown muscleId "ghost"')));
    assert.ok(errors.some((e) => e.includes('no shapes')));
    assert.ok(errors.some((e) => e.includes('unexpectedly renders "chest"')));
    assert.ok(errors.some((e) => e.includes('missing expected region for "traps"')));
  });
});

describe('STANDARD_BODY_MAP spec', () => {
  it('covers all 12 standard muscles on their declared views using the unified viewBox', () => {
    assert.equal(STANDARD_BODY_MAP.viewBox, '0 0 340 600');
    assert.deepEqual(validateBodyMapLayer(STANDARD_BODY_MAP, MUSCLES), []);
  });
});
