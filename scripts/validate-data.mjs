import fs from 'node:fs';
import path from 'node:path';
import { MUSCLES } from '../src/data/muscles.ts';
import { STANDARD_BODY_MAP } from '../src/data/body-map/standard.ts';
import { validateBodyMapLayer, validateMuscleTree } from '../src/lib/muscleTree.ts';

const root = process.cwd();
const exercisesDir = path.join(root, 'src', 'data', 'exercises');

const exerciseFiles = fs
  .readdirSync(exercisesDir)
  .filter((f) => f.endsWith('.ts'))
  .sort();

const combinedExercisesSrc = exerciseFiles
  .map((f) => fs.readFileSync(path.join(exercisesDir, f), 'utf8'))
  .join('\n');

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

// 3. Verify exercise slugs are unique
const slugMatches = [...combinedExercisesSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const uniqueSlugs = new Set(slugMatches);
if (slugMatches.length === 0) failures.push('No exercises found');
if (uniqueSlugs.size !== slugMatches.length) {
  const seen = new Set();
  for (const s of slugMatches) {
    if (seen.has(s)) failures.push(`Duplicate exercise slug: ${s}`);
    seen.add(s);
  }
}

// 4. Verify every primaryMuscle references a real muscle definition
const primaryMatches = [...combinedExercisesSrc.matchAll(/primaryMuscle:\s*'([^']+)'/g)].map((m) => m[1]);
if (primaryMatches.length !== slugMatches.length) {
  failures.push(`Expected ${slugMatches.length} primaryMuscle entries, found ${primaryMatches.length}`);
}
for (const id of primaryMatches) {
  if (!muscleIds.has(id)) {
    failures.push(`Invalid primaryMuscle reference: "${id}"`);
  }
}

// 5. Verify ready anatomy plates exist on disk; track queued pending plates transparently
const anatRegex = /anatomyImage:\s*\{([\s\S]*?)\}/g;
let readyPlates = 0;
let pendingPlates = 0;
let totalKb = 0;
for (const match of combinedExercisesSrc.matchAll(anatRegex)) {
  const block = match[1];
  const srcMatch = block.match(/src:\s*'(\/illustrations\/[^']+)'/);
  if (!srcMatch) {
    failures.push('anatomyImage block missing valid /illustrations/ src');
    continue;
  }
  const relUrl = srcMatch[1];
  const isPending = /status:\s*'pending'/.test(block);
  if (isPending) {
    pendingPlates++;
    console.log(`  asset queued (pending quota): ${relUrl}`);
    continue;
  }
  const filePath = path.join(root, 'public', relUrl.replace(/^\//, ''));
  if (!fs.existsSync(filePath)) {
    failures.push(`Missing illustration asset: ${filePath}`);
  } else {
    readyPlates++;
    const kb = Math.round(fs.statSync(filePath).size / 1024);
    totalKb += kb;
    console.log(`  asset ok: ${relUrl} (${kb} KB)`);
  }
}

// 6. Verify each exercise's activations sum to 100 and reference valid muscleIds + roles
const blockRegex = /slug:\s*'([^']+)'[\s\S]*?activations:\s*\[([\s\S]*?)\]/g;
for (const match of combinedExercisesSrc.matchAll(blockRegex)) {
  const slug = match[1];
  const block = match[2];
  const pcts = [...block.matchAll(/percentEstimate:\s*(\d+)/g)].map((m) => Number(m[1]));
  const sum = pcts.reduce((a, b) => a + b, 0);
  if (sum !== 100) {
    failures.push(`Exercise "${slug}" activation percentages sum to ${sum} (expected 100)`);
  }
  for (const actIdMatch of block.matchAll(/muscleId:\s*'([^']+)'/g)) {
    if (!muscleIds.has(actIdMatch[1])) {
      failures.push(`Exercise "${slug}" has invalid activation muscleId: "${actIdMatch[1]}"`);
    }
  }
  for (const roleMatch of block.matchAll(/role:\s*'([^']+)'/g)) {
    if (!validRoles.has(roleMatch[1])) {
      failures.push(`Exercise "${slug}" has invalid activation role: "${roleMatch[1]}"`);
    }
  }
}

// 7. Verify relatedSlugs resolve to real slugs
for (const match of combinedExercisesSrc.matchAll(/relatedSlugs:\s*\[([^\]]*)\]/g)) {
  const refs = [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!uniqueSlugs.has(ref)) {
      failures.push(`Broken relatedSlug reference: "${ref}"`);
    }
  }
}

// 8. Verify all vector pose keys exist in VectorPoseFrame.tsx
const poseFrameSrc = fs.readFileSync(
  path.join(root, 'src', 'components', 'exercise', 'VectorPoseFrame.tsx'),
  'utf8',
);
for (const match of combinedExercisesSrc.matchAll(/svgComponentKey:\s*'([^']+)'/g)) {
  const key = match[1];
  if (!poseFrameSrc.includes(`case '${key}':`)) {
    failures.push(`Missing VectorPoseFrame case for key: "${key}"`);
  }
}

// 9. Verify all source URLs start with https://
for (const match of combinedExercisesSrc.matchAll(/url:\s*'([^']+)'/g)) {
  if (!match[1].startsWith('https://')) {
    failures.push(`Non-HTTPS source URL: ${match[1]}`);
  }
}

if (failures.length > 0) {
  console.error('Schema validation FAILED:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(
  `Schema validation PASSED (${slugMatches.length} exercises across ${exerciseFiles.length} modules, ${MUSCLES.length} muscles, ${STANDARD_BODY_MAP.views.front.regions.length} front / ${STANDARD_BODY_MAP.views.back.regions.length} back SVG regions, ${readyPlates} ready plates = ${totalKb} KB, ${pendingPlates} queued pending).`,
);
