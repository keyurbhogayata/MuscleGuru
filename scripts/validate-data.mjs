import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const exercisesDir = path.join(root, 'src', 'data', 'exercises');
const musclesPath = path.join(root, 'src', 'data', 'muscles.ts');

const musclesSrc = fs.readFileSync(musclesPath, 'utf8');
const exerciseFiles = fs
  .readdirSync(exercisesDir)
  .filter((f) => f.endsWith('.ts'))
  .sort();

const combinedExercisesSrc = exerciseFiles
  .map((f) => fs.readFileSync(path.join(exercisesDir, f), 'utf8'))
  .join('\n');

const failures = [];

// 1. Verify all 12 muscle IDs exist in muscles.ts
const expectedMuscles = [
  'chest',
  'upper-back-lats',
  'lower-back',
  'shoulders',
  'biceps',
  'triceps',
  'forearms',
  'core',
  'glutes',
  'quads',
  'hamstrings',
  'calves',
];
for (const id of expectedMuscles) {
  if (!musclesSrc.includes(`id: '${id}'`)) {
    failures.push(`Missing muscle definition: ${id}`);
  }
}

// 2. Verify exercise slugs are unique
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

// 3. Verify ready anatomy plates exist on disk; track queued pending plates transparently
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

// 4. Verify each exercise's activations sum to 100
const blockRegex = /slug:\s*'([^']+)'[\s\S]*?activations:\s*\[([\s\S]*?)\]/g;
for (const match of combinedExercisesSrc.matchAll(blockRegex)) {
  const slug = match[1];
  const pcts = [...match[2].matchAll(/percentEstimate:\s*(\d+)/g)].map((m) => Number(m[1]));
  const sum = pcts.reduce((a, b) => a + b, 0);
  if (sum !== 100) {
    failures.push(`Exercise "${slug}" activation percentages sum to ${sum} (expected 100)`);
  }
}

// 5. Verify relatedSlugs resolve to real slugs
for (const match of combinedExercisesSrc.matchAll(/relatedSlugs:\s*\[([^\]]*)\]/g)) {
  const refs = [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!uniqueSlugs.has(ref)) {
      failures.push(`Broken relatedSlug reference: "${ref}"`);
    }
  }
}

// 6. Verify all vector pose keys exist in VectorPoseFrame.tsx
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

// 7. Verify all source URLs start with https://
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
  `Schema validation PASSED (${slugMatches.length} exercises across ${exerciseFiles.length} modules, ${expectedMuscles.length} muscles, ${readyPlates} ready plates = ${totalKb} KB, ${pendingPlates} queued pending).`,
);
