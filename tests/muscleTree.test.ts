import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getAncestors,
  getDescendants,
  getExercisesForMuscle,
  getSubtreeIds,
  matchesCategory,
  muscleAppearsOnLayer,
  resolveRoleMapForLayer,
  validateBodyMapLayer,
  validateMuscleTree,
} from '../src/lib/muscleTree.ts';
import {
  ALL_CATEGORY_OPTIONS,
  EQUIPMENT_OPTIONS,
  MORE_CATEGORY_OPTIONS,
  MUSCLE_MAP,
  MUSCLES,
  PRIMARY_CATEGORY_OPTIONS,
  getCategoryLabel,
  getEquipmentLabel,
} from '../src/data/muscles.ts';
import { STANDARD_BODY_MAP } from '../src/data/body-map/standard.ts';
import { INTERMEDIATE_BODY_MAP } from '../src/data/body-map/intermediate.ts';
import { DETAILED_BODY_MAP } from '../src/data/body-map/detailed.ts';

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
  it('passes for all 51 MUSCLES entries (synced with MUSCLE_MAP) and valid synthetic hierarchy', () => {
    assert.equal(MUSCLES.length, 51);
    assert.equal(Object.keys(MUSCLE_MAP).length, MUSCLES.length);
    for (const m of MUSCLES) {
      assert.ok(Object.hasOwn(MUSCLE_MAP, m.id), `MUSCLE_MAP missing "${m.id}"`);
    }
    assert.equal(MUSCLES.filter((m) => muscleAppearsOnLayer(m, 'detailed')).length, 38);
    assert.deepEqual(validateMuscleTree(MUSCLES), []);
    assert.deepEqual(validateMuscleTree(SAMPLE_TREE), []);
  });

  it('catches duplicate IDs, broken parents, self-parents, cycles, empty views, and empty layers', () => {
    const broken = [
      { id: 'dup', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'dup', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'orphan', parentMuscleId: 'ghost', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'self', parentMuscleId: 'self', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'c1', parentMuscleId: 'c2', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'c2', parentMuscleId: 'c1', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'noview', views: [] as const, mapLayer: 'standard' as const },
      { id: 'nolayer', views: ['front'] as const, mapLayer: 'standard' as const, layers: [] as const },
    ];
    const errors = validateMuscleTree(broken);
    assert.ok(errors.some((e) => e.includes('Duplicate muscle id: dup')));
    assert.ok(errors.some((e) => e.includes('broken parentMuscleId "ghost"')));
    assert.ok(errors.some((e) => e.includes('cannot reference itself')));
    assert.ok(errors.some((e) => e.includes('Cycle detected')));
    assert.ok(errors.some((e) => e.includes('must declare at least one view')));
    assert.ok(errors.some((e) => e.includes('Muscle "nolayer" must declare at least one layer when layers is provided')));
  });
});

describe('muscleAppearsOnLayer', () => {
  it('uses layers.includes(layer) when layers is defined and non-empty', () => {
    const biceps = MUSCLE_MAP.biceps;
    assert.equal(muscleAppearsOnLayer(biceps, 'standard'), true);
    assert.equal(muscleAppearsOnLayer(biceps, 'intermediate'), true);
    assert.equal(muscleAppearsOnLayer(biceps, 'detailed'), false);
  });

  it('falls back to mapLayer when layers is undefined', () => {
    const legacy = { id: 'chest', views: ['front'] as const, mapLayer: 'standard' as const };
    assert.equal(muscleAppearsOnLayer(legacy, 'standard'), true);
    assert.equal(muscleAppearsOnLayer(legacy, 'intermediate'), false);
  });
});

describe('resolveRoleMapForLayer', () => {
  it('rolls leaf activations up to their nearest ancestor on the target layer', () => {
    const result = resolveRoleMapForLayer(
      [{ muscleId: 'mid-lower-chest', role: 'primary' }],
      'standard',
      MUSCLES,
    );
    assert.deepEqual(result, { chest: 'primary' });
  });

  it('applies primary > secondary > stabilizer precedence when sibling activations roll up', () => {
    const secVsStab = resolveRoleMapForLayer(
      [
        { muscleId: 'gluteus-maximus', role: 'secondary' },
        { muscleId: 'gluteus-medius', role: 'stabilizer' },
      ],
      'standard',
      MUSCLES,
    );
    assert.deepEqual(secVsStab, { glutes: 'secondary' });

    const priVsSec = resolveRoleMapForLayer(
      [
        { muscleId: 'gluteus-medius', role: 'secondary' },
        { muscleId: 'gluteus-maximus', role: 'primary' },
      ],
      'standard',
      MUSCLES,
    );
    assert.deepEqual(priVsSec, { glutes: 'primary' });
  });

  it('keeps exact match on the same layer', () => {
    const result = resolveRoleMapForLayer(
      [{ muscleId: 'mid-lower-chest', role: 'primary' }],
      'intermediate',
      MUSCLES,
    );
    assert.deepEqual(result, { 'mid-lower-chest': 'primary' });
  });

  it('does not fan parent-only activations downward onto a finer layer', () => {
    const result = resolveRoleMapForLayer(
      [{ muscleId: 'core', role: 'stabilizer' }],
      'intermediate',
      MUSCLES,
    );
    assert.deepEqual(result, {});
  });

  it('prevents descending role overwrites and upgrades stabilizer to secondary', () => {
    const priThenSec = resolveRoleMapForLayer(
      [
        { muscleId: 'gluteus-maximus', role: 'primary' },
        { muscleId: 'gluteus-medius', role: 'secondary' },
      ],
      'standard',
      MUSCLES,
    );
    assert.deepEqual(priThenSec, { glutes: 'primary' });

    const priThenStab = resolveRoleMapForLayer(
      [
        { muscleId: 'gluteus-maximus', role: 'primary' },
        { muscleId: 'gluteus-medius', role: 'stabilizer' },
      ],
      'standard',
      MUSCLES,
    );
    assert.deepEqual(priThenStab, { glutes: 'primary' });

    const stabThenSec = resolveRoleMapForLayer(
      [
        { muscleId: 'gluteus-medius', role: 'stabilizer' },
        { muscleId: 'gluteus-maximus', role: 'secondary' },
      ],
      'standard',
      MUSCLES,
    );
    assert.deepEqual(stabThenSec, { glutes: 'secondary' });
  });

  it('stops at the nearest ancestor on the target layer in a 3-level hierarchy', () => {
    const tree = [
      { id: 'root', views: ['front'] as const, layers: ['standard'] as const },
      { id: 'parent', parentMuscleId: 'root', views: ['front'] as const, layers: ['standard', 'intermediate'] as const },
      { id: 'leaf', parentMuscleId: 'parent', views: ['front'] as const, layers: ['detailed'] as const },
    ];
    const result = resolveRoleMapForLayer([{ muscleId: 'leaf', role: 'primary' }], 'standard', tree);
    assert.deepEqual(result, { parent: 'primary' });
  });

  it('ignores unknown muscleIds and safely handles cyclic trees', () => {
    assert.deepEqual(
      resolveRoleMapForLayer([{ muscleId: 'nonexistent', role: 'primary' }], 'standard', MUSCLES),
      {},
    );

    const cyclic = [
      { id: 'a', parentMuscleId: 'b', views: ['front'] as const, layers: ['detailed'] as const },
      { id: 'b', parentMuscleId: 'a', views: ['front'] as const, layers: ['detailed'] as const },
    ];
    assert.deepEqual(resolveRoleMapForLayer([{ muscleId: 'a', role: 'primary' }], 'standard', cyclic), {});
  });

  it('keeps parent and child separate when both appear on the target layer', () => {
    const result = resolveRoleMapForLayer(
      [
        { muscleId: 'biceps', role: 'secondary' },
        { muscleId: 'brachialis', role: 'primary' },
      ],
      'intermediate',
      MUSCLES,
    );
    assert.deepEqual(result, { biceps: 'secondary', brachialis: 'primary' });
  });
});

describe('validateBodyMapLayer', () => {
  it('catches duplicate regionId, unknown muscleId, empty shapes, empty path d, wrong-layer regions, and view mismatches', () => {
    const testMuscles = [
      { id: 'chest', views: ['front'] as const, mapLayer: 'standard' as const },
      { id: 'traps', views: ['front', 'back'] as const, mapLayer: 'standard' as const },
      { id: 'upper-chest', views: ['front'] as const, mapLayer: 'intermediate' as const, layers: ['intermediate'] as const },
    ];
    const invalidSpec = {
      layer: 'standard' as const,
      viewBox: '0 0 340 600',
      views: {
        front: {
          ariaLabel: 'Front',
          silhouette: [
            { shape: { kind: 'path' as const, d: '   ' }, className: 'body-silhouette' as const },
          ],
          regions: [
            {
              regionId: 'r1',
              muscleId: 'chest' as const,
              shapes: [{ kind: 'path' as const, d: 'M0 0' }],
              detailLines: [{ kind: 'path' as const, d: '  ' }],
            },
            { regionId: 'r1', muscleId: 'ghost' as 'chest', shapes: [] },
            { regionId: 'shared-id', muscleId: 'traps' as const, shapes: [{ kind: 'path' as const, d: '   ' }] },
            { regionId: 'wrong-layer', muscleId: 'upper-chest' as const, shapes: [{ kind: 'path' as const, d: 'M0 0' }] },
          ],
        },
        back: {
          ariaLabel: 'Back',
          silhouette: [],
          regions: [
            { regionId: 'shared-id', muscleId: 'chest' as const, shapes: [{ kind: 'path' as const, d: 'M0 0' }] },
          ],
        },
      },
    };
    const errors = validateBodyMapLayer(invalidSpec, testMuscles);
    assert.ok(errors.some((e) => e.includes('Duplicate regionId "r1"')));
    assert.ok(errors.some((e) => e.includes('Duplicate regionId "shared-id"')));
    assert.ok(errors.some((e) => e.includes('unknown muscleId "ghost"')));
    assert.ok(errors.some((e) => e.includes('no shapes')));
    assert.ok(errors.some((e) => e.includes('Silhouette in standard/front has an empty path')));
    assert.ok(errors.some((e) => e.includes('detailLines in standard/front has an empty path')));
    assert.ok(errors.some((e) => e.includes('Region "shared-id" in standard/front has an empty path')));
    assert.ok(errors.some((e) => e.includes('unexpectedly renders "upper-chest" (not on layer "standard")')));
    assert.ok(errors.some((e) => e.includes('unexpectedly renders "chest"')));
    assert.ok(errors.some((e) => e.includes('missing expected region for "traps"')));
  });

  it('respects explicit layers membership when checking required regions', () => {
    const testMuscles = [
      {
        id: 'biceps',
        views: ['front'] as const,
        mapLayer: 'standard' as const,
        layers: ['standard', 'intermediate'] as const,
      },
    ];
    const spec = {
      layer: 'intermediate' as const,
      viewBox: '0 0 340 600',
      views: {
        front: { ariaLabel: 'Front', silhouette: [], regions: [] },
        back: { ariaLabel: 'Back', silhouette: [], regions: [] },
      },
    };
    const errors = validateBodyMapLayer(spec, testMuscles);
    assert.ok(errors.some((e) => e.includes('missing expected region for "biceps"')));
  });
});

describe('STANDARD_BODY_MAP spec', () => {
  it('covers all 12 standard muscles on their declared views using the unified viewBox', () => {
    assert.equal(STANDARD_BODY_MAP.layer, 'standard');
    assert.equal(STANDARD_BODY_MAP.viewBox, '0 0 340 600');
    for (const view of ['front', 'back'] as const) {
      assert.ok(STANDARD_BODY_MAP.views[view].ariaLabel.trim().length > 0, `empty ariaLabel on ${view}`);
      assert.ok(STANDARD_BODY_MAP.views[view].silhouette.length > 0, `empty silhouette on ${view}`);
    }
    assert.deepEqual(validateBodyMapLayer(STANDARD_BODY_MAP, MUSCLES), []);
  });
});

describe('INTERMEDIATE_BODY_MAP spec', () => {
  it('covers all 26 intermediate muscles across 15 front and 13 back regions with dual-view muscles intact', () => {
    assert.equal(INTERMEDIATE_BODY_MAP.layer, 'intermediate');
    assert.equal(INTERMEDIATE_BODY_MAP.viewBox, '0 0 340 600');
    for (const view of ['front', 'back'] as const) {
      assert.ok(INTERMEDIATE_BODY_MAP.views[view].ariaLabel.trim().length > 0, `empty ariaLabel on ${view}`);
      assert.ok(INTERMEDIATE_BODY_MAP.views[view].silhouette.length > 0, `empty silhouette on ${view}`);
    }
    assert.deepEqual(validateBodyMapLayer(INTERMEDIATE_BODY_MAP, MUSCLES), []);

    const frontRegions = INTERMEDIATE_BODY_MAP.views.front.regions;
    const backRegions = INTERMEDIATE_BODY_MAP.views.back.regions;
    assert.equal(new Set(frontRegions.map((r) => r.regionId)).size, 15);
    assert.equal(new Set(backRegions.map((r) => r.regionId)).size, 13);

    const frontMuscleIds = new Set(frontRegions.map((r) => r.muscleId));
    const backMuscleIds = new Set(backRegions.map((r) => r.muscleId));
    const allMuscleIds = new Set([...frontMuscleIds, ...backMuscleIds]);
    assert.equal(allMuscleIds.size, 26);

    assert.ok(frontMuscleIds.has('traps') && backMuscleIds.has('traps'));
    assert.ok(frontMuscleIds.has('lateral-deltoid') && backMuscleIds.has('lateral-deltoid'));

    assert.ok(frontMuscleIds.has('tibialis-anterior'));
    assert.ok(!frontMuscleIds.has('calves'));
    assert.ok(backMuscleIds.has('gastrocnemius'));
    assert.ok(backMuscleIds.has('soleus'));
  });
});

describe('DETAILED_BODY_MAP spec', () => {
  it('covers all 38 detailed muscles across 20 front and 21 back regions with dual-view muscles intact', () => {
    assert.equal(DETAILED_BODY_MAP.layer, 'detailed');
    assert.equal(DETAILED_BODY_MAP.viewBox, '0 0 340 600');
    for (const view of ['front', 'back'] as const) {
      assert.ok(DETAILED_BODY_MAP.views[view].ariaLabel.trim().length > 0, `empty ariaLabel on ${view}`);
      assert.ok(DETAILED_BODY_MAP.views[view].silhouette.length > 0, `empty silhouette on ${view}`);
    }
    assert.deepEqual(validateBodyMapLayer(DETAILED_BODY_MAP, MUSCLES), []);

    const frontRegions = DETAILED_BODY_MAP.views.front.regions;
    const backRegions = DETAILED_BODY_MAP.views.back.regions;
    assert.equal(new Set(frontRegions.map((r) => r.regionId)).size, 20);
    assert.equal(new Set(backRegions.map((r) => r.regionId)).size, 21);

    const frontMuscleIds = new Set(frontRegions.map((r) => r.muscleId));
    const backMuscleIds = new Set(backRegions.map((r) => r.muscleId));
    const allMuscleIds = new Set([...frontMuscleIds, ...backMuscleIds]);
    assert.equal(allMuscleIds.size, 38);

    for (const dual of ['upper-traps', 'lateral-deltoid', 'brachioradialis'] as const) {
      assert.ok(frontMuscleIds.has(dual) && backMuscleIds.has(dual), `expected dual-view muscle "${dual}"`);
    }

    for (const replaced of ['traps', 'abs', 'biceps', 'triceps', 'quads', 'hamstrings'] as const) {
      assert.ok(!allMuscleIds.has(replaced), `parent muscle "${replaced}" should not appear on detailed layer`);
    }
  });
});

describe('matchesCategory and multi-category filtering', () => {
  const multiCatExercises = [
    {
      slug: 'cat-cow',
      category: 'warm-up' as const,
      secondaryCategories: ['stretch' as const, 'yoga' as const],
      primaryMuscle: 'lower-back',
      equipment: 'bodyweight' as const,
      difficulty: 'beginner' as const,
      activations: [{ muscleId: 'lower-back', role: 'primary' as const }],
    },
    {
      slug: 'kettlebell-swing',
      category: 'strength' as const,
      secondaryCategories: ['cardio' as const],
      primaryMuscle: 'glutes',
      equipment: 'kettlebells' as const,
      difficulty: 'intermediate' as const,
      activations: [{ muscleId: 'glutes', role: 'primary' as const }],
    },
    {
      slug: 'smith-squat',
      category: 'strength' as const,
      primaryMuscle: 'quads',
      equipment: 'smith-machine' as const,
      difficulty: 'beginner' as const,
      activations: [{ muscleId: 'quads', role: 'primary' as const }],
    },
  ];

  const miniTree = [
    { id: 'lower-back', views: ['back'] as const, mapLayer: 'standard' as const },
    { id: 'glutes', views: ['back'] as const, mapLayer: 'standard' as const },
    { id: 'quads', views: ['front'] as const, mapLayer: 'standard' as const },
  ];

  it('matches primary, secondaryCategories, and all without throwing on undefined secondaryCategories', () => {
    assert.equal(matchesCategory(multiCatExercises[0], 'all'), true);
    assert.equal(matchesCategory(multiCatExercises[0], 'warm-up'), true);
    assert.equal(matchesCategory(multiCatExercises[0], 'stretch'), true);
    assert.equal(matchesCategory(multiCatExercises[0], 'yoga'), true);
    assert.equal(matchesCategory(multiCatExercises[0], 'cardio'), false);
    assert.equal(matchesCategory(multiCatExercises[2], 'strength'), true);
    assert.equal(matchesCategory(multiCatExercises[2], 'stretch'), false);
  });

  it('filters getExercisesForMuscle by category and new equipment values with zero duplicates', () => {
    const asWarmUp = getExercisesForMuscle('lower-back', multiCatExercises, miniTree, {
      category: 'warm-up',
    });
    const asStretch = getExercisesForMuscle('lower-back', multiCatExercises, miniTree, {
      category: 'stretch',
    });
    assert.deepEqual(asWarmUp.primary.map((e) => e.slug), ['cat-cow']);
    assert.deepEqual(asStretch.primary.map((e) => e.slug), ['cat-cow']);

    const kbCardio = getExercisesForMuscle('glutes', multiCatExercises, miniTree, {
      category: 'cardio',
      equipment: 'kettlebells',
    });
    assert.deepEqual(kbCardio.primary.map((e) => e.slug), ['kettlebell-swing']);

    const smith = getExercisesForMuscle('quads', multiCatExercises, miniTree, {
      equipment: 'smith-machine',
    });
    assert.deepEqual(smith.primary.map((e) => e.slug), ['smith-squat']);

    const none = getExercisesForMuscle('quads', multiCatExercises, miniTree, {
      category: 'yoga',
    });
    assert.deepEqual(none.all, []);
  });
});

describe('category and equipment option metadata', () => {
  it('exposes primary pills, overflow categories, and 8 equipment filters with clean labels', () => {
    assert.deepEqual(
      PRIMARY_CATEGORY_OPTIONS.map((o) => o.id),
      ['all', 'strength', 'warm-up', 'stretch', 'cardio', 'yoga'],
    );
    assert.deepEqual(
      MORE_CATEGORY_OPTIONS.map((o) => o.id),
      ['recovery', 'pilates', 'mobility'],
    );
    assert.equal(ALL_CATEGORY_OPTIONS.length, PRIMARY_CATEGORY_OPTIONS.length + MORE_CATEGORY_OPTIONS.length);
    assert.deepEqual(
      EQUIPMENT_OPTIONS.map((o) => o.id),
      ['all', 'bodyweight', 'dumbbells', 'barbell', 'cable', 'machine', 'kettlebells', 'smith-machine', 'resistance-band'],
    );
    assert.equal(getCategoryLabel('warm-up'), 'Warm-Up');
    assert.equal(getCategoryLabel('stretch'), 'Stretches');
    assert.equal(getCategoryLabel('yoga'), 'Yoga');
    assert.equal(getEquipmentLabel('smith-machine'), 'Smith Machine');
    assert.equal(getEquipmentLabel('resistance-band'), 'Resistance Band');
    assert.equal(getEquipmentLabel('kettlebells'), 'Kettlebells');
  });
});
