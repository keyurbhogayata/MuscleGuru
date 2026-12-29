import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MUSCLES } from '../src/data/muscles.ts';
import { STANDARD_BODY_MAP } from '../src/data/body-map/standard.ts';
import { validateBodyMapLayer, validateMuscleTree } from '../src/lib/muscleTree.ts';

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

// 2. Validate declarative SVG body-map layer integrity (unique regionIds, view coverage, valid muscleIds)
for (const err of validateBodyMapLayer(STANDARD_BODY_MAP, MUSCLES)) {
  failures.push(`Body map layer: ${err}`);
}

// 3. Dynamically import all exercise modules and collect { file, ex } records
const exerciseRecords = [];
for (const file of exerciseFiles) {
  const filePath = path.join(exercisesDir, file);
  const mod = await import(pathToFileURL(filePath).href);
  const exercises = Object.values(mod).filter(Array.isArray).flat();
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
  if (!ex?.slug || typeof ex.slug !== 'string') {
    failures.push(`Exercise in "${file}" is missing a valid slug`);
    continue;
  }
  if (uniqueSlugs.has(ex.slug)) {
    failures.push(`Duplicate exercise slug "${ex.slug}" in "${file}"`);
  }
  uniqueSlugs.add(ex.slug);
}

const poseFrameSrc = fs.readFileSync(
  path.join(root, 'src', 'components', 'exercise', 'VectorPoseFrame.tsx'),
  'utf8',
);

let readyPlates = 0;
let pendingPlates = 0;
let totalKb = 0;

// 5. Validate each exercise record directly
for (const { file, ex } of exerciseRecords) {
  const slug = ex?.slug ?? `<unknown in ${file}>`;

  // primaryMuscle validity
  if (!muscleIds.has(ex.primaryMuscle)) {
    failures.push(`Exercise "${slug}" (${file}) has invalid primaryMuscle reference: "${ex.primaryMuscle}"`);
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

  // activations validity, sum === 100, and primaryMuscle parity
  if (!Array.isArray(ex.activations) || ex.activations.length === 0) {
    failures.push(`Exercise "${slug}" (${file}) must have a non-empty activations array`);
  } else {
    let sum = 0;
    for (const act of ex.activations) {
      if (!Number.isInteger(act.percentEstimate) || act.percentEstimate <= 0) {
        failures.push(
          `Exercise "${slug}" (${file}) has invalid activation percentEstimate: ${String(act.percentEstimate)}`,
        );
      } else {
        sum += act.percentEstimate;
      }
      if (!muscleIds.has(act.muscleId)) {
        failures.push(`Exercise "${slug}" (${file}) has invalid activation muscleId: "${act.muscleId}"`);
      }
      if (!validRoles.has(act.role)) {
        failures.push(`Exercise "${slug}" (${file}) has invalid activation role: "${act.role}"`);
      }
    }
    if (sum !== 100) {
      failures.push(`Exercise "${slug}" (${file}) activation percentages sum to ${sum} (expected 100)`);
    }
    if (!ex.activations.some((a) => a.muscleId === ex.primaryMuscle && a.role === 'primary')) {
      failures.push(
        `Exercise "${slug}" (${file}) activations lack a primary entry matching primaryMuscle "${ex.primaryMuscle}"`,
      );
    }
  }

  // relatedSlugs resolution
  if (Array.isArray(ex.relatedSlugs)) {
    for (const ref of ex.relatedSlugs) {
      if (!uniqueSlugs.has(ref)) {
        failures.push(`Exercise "${slug}" (${file}) has broken relatedSlug reference: "${ref}"`);
      }
    }
  }

  // vectorFrames svgComponentKey resolution
  if (Array.isArray(ex.vectorFrames)) {
    for (const frame of ex.vectorFrames) {
      const key = frame?.svgComponentKey;
      if (!key || !poseFrameSrc.includes(`case '${key}':`)) {
        failures.push(`Exercise "${slug}" (${file}) references missing VectorPoseFrame case for key: "${key}"`);
      }
    }
  }

  // sources HTTPS URLs
  if (Array.isArray(ex.sources)) {
    for (const src of ex.sources) {
      if (typeof src?.url !== 'string' || !src.url.startsWith('https://')) {
        failures.push(`Exercise "${slug}" (${file}) has non-HTTPS source URL: ${String(src?.url)}`);
      }
    }
  }
}

if (failures.length > 0) {
  console.error('Schema validation FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(
  `Schema validation PASSED (${exerciseRecords.length} exercises across ${exerciseFiles.length} modules, ${MUSCLES.length} muscles, ${STANDARD_BODY_MAP.views.front.regions.length} front / ${STANDARD_BODY_MAP.views.back.regions.length} back SVG regions, ${readyPlates} ready plates = ${totalKb} KB, ${pendingPlates} queued pending).`,
);
