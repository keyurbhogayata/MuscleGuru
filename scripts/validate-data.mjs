import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MUSCLES, ALL_CATEGORY_OPTIONS, EQUIPMENT_OPTIONS } from '../src/data/muscles.ts';
import { STANDARD_BODY_MAP } from '../src/data/body-map/standard.ts';
import { INTERMEDIATE_BODY_MAP } from '../src/data/body-map/intermediate.ts';
import { DETAILED_BODY_MAP } from '../src/data/body-map/detailed.ts';
import { getSubtreeIds, validateBodyMapLayer, validateMuscleTree } from '../src/lib/muscleTree.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exercisesDir = path.join(root, 'src', 'data', 'exercises');

const exerciseFiles = fs
  .readdirSync(exercisesDir)
  .filter((f) => f.endsWith('.ts'))
  .sort();

const failures = [];

// 1. Validate muscle-tree integrity (unique IDs, valid parentMuscleId, no cycles, non-empty views)
for (const err of validateMuscleTree(MUSCLES)) {
  failures.push(`Muscle tree: ${err}`);
}

const muscleIds = new Set(MUSCLES.map((m) => m.id));
const validRoles = new Set(['primary', 'secondary', 'stabilizer']);
const validCategories = new Set(ALL_CATEGORY_OPTIONS.filter((o) => o.id !== 'all').map((o) => o.id));
const validEquipment = new Set(EQUIPMENT_OPTIONS.filter((o) => o.id !== 'all').map((o) => o.id));
const validTimingModes = new Set(['reps', 'hold', 'interval']);

// 2. Validate declarative SVG body-map layer integrity (unique regionIds, view coverage, valid muscleIds)
const BODY_MAP_LAYERS = [STANDARD_BODY_MAP, INTERMEDIATE_BODY_MAP, DETAILED_BODY_MAP];
for (const layerSpec of BODY_MAP_LAYERS) {
  for (const err of validateBodyMapLayer(layerSpec, MUSCLES)) {
    failures.push(`Body map layer (${layerSpec.layer}): ${err}`);
  }
}

// 3. Dynamically import all exercise modules and collect { file, ex } records
const exerciseRecords = [];
for (const file of exerciseFiles) {
  const filePath = path.join(exercisesDir, file);
  const mod = await import(pathToFileURL(filePath).href);
  const exercises = Object.entries(mod)
    .filter(([k, v]) => k.endsWith('_EXERCISES') && Array.isArray(v))
    .flatMap(([, v]) => v);
  if (exercises.length === 0) {
    failures.push(`Exercise module "${file}" exported 0 exercises`);
    continue;
  }
  for (const ex of exercises) {
    exerciseRecords.push({ file, ex });
  }
}

if (exerciseRecords.length === 0) {
  failures.push('No exercises found');
}

// 4. Verify exercise slugs are unique
const uniqueSlugs = new Set();
for (const { file, ex } of exerciseRecords) {
  if (!ex || typeof ex !== 'object' || Array.isArray(ex)) {
    failures.push(`Exercise in "${file}" is not an object`);
    continue;
  }
  if (!ex.slug || typeof ex.slug !== 'string') {
    failures.push(`Exercise in "${file}" is missing a valid slug`);
    continue;
  }
  if (uniqueSlugs.has(ex.slug)) {
    failures.push(`Duplicate exercise slug "${ex.slug}" in "${file}"`);
  }
  uniqueSlugs.add(ex.slug);
}

const poseFrameSrc = [
  fs.readFileSync(path.join(root, 'src', 'components', 'exercise', 'VectorPoseFrame.tsx'), 'utf8'),
  fs.readFileSync(
    path.join(root, 'src', 'components', 'exercise', 'Wave2VectorPoseFrames.tsx'),
    'utf8',
  ),
  fs.readFileSync(
    path.join(root, 'src', 'components', 'exercise', 'Wave3VectorPoseFrames.tsx'),
    'utf8',
  ),
].join('\n');

let readyPlates = 0;
let pendingPlates = 0;
let totalKb = 0;

// 5. Validate each exercise record directly
for (const { file, ex } of exerciseRecords) {
  if (!ex || typeof ex !== 'object' || Array.isArray(ex)) continue;
  const slug = ex.slug ?? `<unknown in ${file}>`;

  // primaryMuscle validity
  if (!muscleIds.has(ex.primaryMuscle)) {
    failures.push(`Exercise "${slug}" (${file}) has invalid primaryMuscle reference: "${ex.primaryMuscle}"`);
  }

  // category & secondaryCategories validity
  if (!validCategories.has(ex.category)) {
    failures.push(`Exercise "${slug}" (${file}) has invalid category: "${String(ex.category)}"`);
  }
  if (ex.secondaryCategories !== undefined) {
    if (!Array.isArray(ex.secondaryCategories)) {
      failures.push(`Exercise "${slug}" (${file}) secondaryCategories must be an array`);
    } else {
      const seenSec = new Set();
      for (const sec of ex.secondaryCategories) {
        if (!validCategories.has(sec)) {
          failures.push(`Exercise "${slug}" (${file}) has invalid secondaryCategory: "${String(sec)}"`);
        } else if (sec === ex.category) {
          failures.push(`Exercise "${slug}" (${file}) duplicates primary category "${sec}" in secondaryCategories`);
        } else if (seenSec.has(sec)) {
          failures.push(`Exercise "${slug}" (${file}) has duplicate secondaryCategory "${sec}"`);
        } else {
          seenSec.add(sec);
        }
      }
    }
  }

  // equipment validity
  if (!validEquipment.has(ex.equipment)) {
    failures.push(`Exercise "${slug}" (${file}) has invalid equipment: "${String(ex.equipment)}"`);
  }

  // timingMode / holdProfile / intervalProfile validity
  if (ex.timingMode !== undefined && !validTimingModes.has(ex.timingMode)) {
    failures.push(`Exercise "${slug}" (${file}) has invalid timingMode: "${String(ex.timingMode)}"`);
  }
  if (ex.timingMode === 'hold') {
    if (!ex.holdProfile || !Number.isInteger(ex.holdProfile.holdSeconds) || ex.holdProfile.holdSeconds <= 0) {
      failures.push(`Exercise "${slug}" (${file}) timingMode="hold" requires holdProfile.holdSeconds > 0`);
    }
    if (
      ex.holdProfile?.restSeconds !== undefined &&
      (!Number.isInteger(ex.holdProfile.restSeconds) || ex.holdProfile.restSeconds < 0)
    ) {
      failures.push(`Exercise "${slug}" (${file}) holdProfile.restSeconds must be an integer >= 0`);
    }
  }
  if (ex.timingMode === 'interval') {
    if (
      !ex.intervalProfile ||
      !Number.isInteger(ex.intervalProfile.workSeconds) ||
      ex.intervalProfile.workSeconds <= 0 ||
      !Number.isInteger(ex.intervalProfile.restSeconds) ||
      ex.intervalProfile.restSeconds < 0
    ) {
      failures.push(`Exercise "${slug}" (${file}) timingMode="interval" requires valid intervalProfile workSeconds/restSeconds`);
    }
  }

  // anatomyImage asset existence / pending tracking
  const relUrl = ex.anatomyImage?.src;
  if (typeof relUrl !== 'string' || !relUrl.startsWith('/illustrations/')) {
    failures.push(`Exercise "${slug}" (${file}) anatomyImage.src missing valid /illustrations/ path`);
  } else if (ex.anatomyImage.status === 'pending') {
    pendingPlates++;
    console.log(`  asset queued (pending quota): ${relUrl}`);
  } else {
    const filePath = path.join(root, 'public', relUrl.replace(/^\//, ''));
    if (!fs.existsSync(filePath)) {
      failures.push(`Exercise "${slug}" (${file}) missing illustration asset: ${filePath}`);
    } else {
      readyPlates++;
      const kb = Math.round(fs.statSync(filePath).size / 1024);
      totalKb += kb;
      console.log(`  asset ok: ${relUrl} (${kb} KB)`);
    }
  }

  // activations validity, unique muscleIds, sum === 100, and subtree-aware primaryMuscle parity
  if (!Array.isArray(ex.activations) || ex.activations.length === 0) {
    failures.push(`Exercise "${slug}" (${file}) must have a non-empty activations array`);
  } else {
    let sum = 0;
    const seenActIds = new Set();
    for (const act of ex.activations) {
      if (!act || typeof act !== 'object' || Array.isArray(act)) {
        failures.push(`Exercise "${slug}" (${file}) contains a non-object activation entry`);
        continue;
      }
      if (!Number.isInteger(act.percentEstimate) || act.percentEstimate <= 0) {
        failures.push(
          `Exercise "${slug}" (${file}) has invalid activation percentEstimate: ${String(act.percentEstimate)}`,
        );
      } else {
        sum += act.percentEstimate;
      }
      if (!muscleIds.has(act.muscleId)) {
        failures.push(`Exercise "${slug}" (${file}) has invalid activation muscleId: "${act.muscleId}"`);
      } else if (seenActIds.has(act.muscleId)) {
        failures.push(`Exercise "${slug}" (${file}) has duplicate activation muscleId: "${act.muscleId}"`);
      } else {
        seenActIds.add(act.muscleId);
      }
      if (!validRoles.has(act.role)) {
        failures.push(`Exercise "${slug}" (${file}) has invalid activation role: "${act.role}"`);
      }
    }
    if (sum !== 100) {
      failures.push(`Exercise "${slug}" (${file}) activation percentages sum to ${sum} (expected 100)`);
    }
    if (muscleIds.has(ex.primaryMuscle)) {
      const primarySubtree = getSubtreeIds(ex.primaryMuscle, MUSCLES);
      if (
        !ex.activations.some(
          (a) => a && typeof a === 'object' && !Array.isArray(a) && a.role === 'primary' && primarySubtree.has(a.muscleId),
        )
      ) {
        failures.push(
          `Exercise "${slug}" (${file}) activations lack a primary entry matching primaryMuscle "${ex.primaryMuscle}" (or its descendants)`,
        );
      }
    }
  }

  // relatedSlugs resolution
  if (Array.isArray(ex.relatedSlugs)) {
    for (const ref of ex.relatedSlugs) {
      if (!uniqueSlugs.has(ref)) {
        failures.push(`Exercise "${slug}" (${file}) has broken relatedSlug reference: "${ref}"`);
      }
    }
  } else {
    failures.push(`Exercise "${slug}" (${file}) must have a relatedSlugs array`);
  }

  // vectorFrames svgComponentKey resolution
  if (Array.isArray(ex.vectorFrames)) {
    for (const frame of ex.vectorFrames) {
      const key = frame?.svgComponentKey;
      if (!key || !poseFrameSrc.includes(`case '${key}':`)) {
        failures.push(`Exercise "${slug}" (${file}) references missing VectorPoseFrame case for key: "${key}"`);
      }
    }
  } else {
    failures.push(`Exercise "${slug}" (${file}) must have a vectorFrames array`);
  }

  // sources HTTPS URLs
  if (Array.isArray(ex.sources)) {
    for (const src of ex.sources) {
      if (typeof src?.url !== 'string' || !src.url.startsWith('https://')) {
        failures.push(`Exercise "${slug}" (${file}) has non-HTTPS source URL: ${String(src?.url)}`);
      }
    }
  } else {
    failures.push(`Exercise "${slug}" (${file}) must have a sources array`);
  }
}

if (failures.length > 0) {
  console.error('Schema validation FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

const layerSummary = BODY_MAP_LAYERS.map(
  (l) => `${l.layer}: ${l.views.front.regions.length} front / ${l.views.back.regions.length} back`,
).join('; ');

console.log(
  `Schema validation PASSED (${exerciseRecords.length} exercises across ${exerciseFiles.length} modules, ${MUSCLES.length} muscles, SVG layers [${layerSummary}], ${readyPlates} ready plates = ${totalKb} KB, ${pendingPlates} queued pending).`,
);
