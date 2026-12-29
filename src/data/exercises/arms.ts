import type { Exercise } from '../../types/exercise';

export const ARMS_EXERCISES: Exercise[] = [
  {
    slug: 'dumbbell-bicep-curl',
    name: 'Dumbbell Bicep Curl',
    altNames: ['Supinated Dumbbell Curl', 'Standing Bicep Curl'],
    category: 'strength',
    primaryMuscle: 'biceps',
    bodyViews: ['front'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Underhand (supinated, palms facing forward/up)',
    starterPrescription: '3 × 10–12 reps',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale while curling up smoothly; inhale during the 3-second controlled lower.',
    activations: [
      { muscleId: 'biceps-long-head', label: 'Biceps (Long Head)', role: 'primary', percentEstimate: 39 },
      { muscleId: 'biceps-short-head', label: 'Biceps (Short Head)', role: 'primary', percentEstimate: 39 },
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Stabilize)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'bicepcurl-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Stand tall, knees soft, elbows pinned at sides, palms forward holding dumbbells low.',
        svgComponentKey: 'bicepcurl-setup',
      },
      {
        id: 'bicepcurl-2',
        phaseLabel: '2. Mid-Curl',
        cueCaption: 'Bend strictly at the elbow with zero backward torso swing or shoulder shrug.',
        svgComponentKey: 'bicepcurl-mid',
      },
      {
        id: 'bicepcurl-3',
        phaseLabel: '3. Peak Squeeze',
        cueCaption: 'Squeeze biceps at top (~120–130° elbow bend), pause 1s, then lower over 3 seconds.',
        svgComponentKey: 'bicepcurl-top',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-bicep-curl.webp',
      alt: 'Medical-textbook style anatomical illustration of the dumbbell bicep curl showing primary biceps in red, secondary forearms in orange, and stabilizing front delts in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 standing view • mid-curl',
    },
    formGuide: {
      summary:
        'The classic single-joint elbow-flexion lift isolating both heads of the biceps through a full bottom stretch without torso momentum.',
      steps: [
        {
          title: 'Stand tall & pin elbows',
          instruction:
            'Stand feet hip-width apart with knees softly unlocked and glutes lightly braced. Hold dumbbells at arms length beside your thighs with palms turned forward (supinated).',
        },
        {
          title: 'Curl smoothly without swinging',
          instruction:
            'Keeping your elbows anchored calmly beside your ribs, exhale and bend the elbows to curl both dumbbells up toward your shoulders in a smooth semicircular arc.',
        },
        {
          title: 'Squeeze at the top (keep wrists straight)',
          instruction:
            'Pause for 1 second near shoulder height with wrists straight (avoid curling knuckles inward toward forearms). Stop before letting elbows drift high toward your chin.',
        },
        {
          title: 'Lower slowly into full extension',
          instruction:
            'Inhale and lower the weights over 3 steady seconds until your elbows straighten completely at the bottom before starting the next repetition.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Elbows stay tucked quietly at the sides — shoulders never roll forward to cheat.' },
        { category: 'Grip', cue: 'Full wrapped palms facing up; wrists remain straight and strong throughout.' },
        { category: 'Bracing', cue: 'Torso stands completely vertical with zero lower-back arch or hip rocking.' },
        { category: 'Breathing', cue: 'Exhale raising the dumbbells; inhale during the controlled 3-second lowering phase.' },
        { category: 'ROM', cue: 'Full straight-arm bottom stretch without dropping into slack shoulder posture.' },
      ],
      commonMistakes: [
        {
          mistake: 'Swinging the lower back backward to heave weight',
          whyItMatters: 'Momentum takes tension off the biceps and stresses the lumbar spine.',
          fix: 'Lighten the dumbbells or stand with upper back gently against a wall.',
        },
        {
          mistake: 'Letting elbows shoot far forward at the top',
          whyItMatters: 'Shifts work onto the front deltoids and rests the biceps vertically.',
          fix: 'Stop curling once forearms reach near-vertical and squeeze hard without raising elbows.',
        },
        {
          mistake: 'Dropping the weights quickly down',
          whyItMatters: 'Skips the highest muscle-building eccentric tension.',
          fix: 'Count a slow 3-second lowering phase on every single rep.',
        },
      ],
      safetyNotes: [
        'Use slightly narrower or neutral wrists if straight-bar/supinated curls irritate the inside of your elbow.',
        'Train full controlled range before jumping up dumbbell increments.',
      ],
      easierVariant: 'Alternating Seated Dumbbell Curl (backrest eliminates lower-back swing)',
      harderVariant: 'Incline Dumbbell Curl (shoulders behind torso for deeper long-head stretch)',
    },
    relatedSlugs: ['hammer-curl', 'lat-pulldown', 'one-arm-dumbbell-row'],
    sources: [
      {
        title: 'ExRx.net — Dumbbell Curl Guide',
        url: 'https://exrx.net/WeightExercises/Biceps/DBCurl',
      },
      {
        title: 'WeightTraining.Guide — Dumbbell Curl Instructions',
        url: 'https://weighttraining.guide/exercises/dumbbell-curl/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'hammer-curl',
    name: 'Hammer Curl',
    altNames: ['Neutral-Grip Dumbbell Curl', 'Dumbbell Hammer Curl'],
    category: 'strength',
    primaryMuscle: 'brachialis',
    bodyViews: ['front'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Neutral (palms facing inward, thumbs pointing up)',
    starterPrescription: '3 × 10–12 reps',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale curling thumbs upward; inhale lowering slowly with straight wrists.',
    activations: [
      { muscleId: 'brachialis', label: 'Brachialis', role: 'primary', percentEstimate: 44 },
      { muscleId: 'biceps-long-head', label: 'Biceps (Long Head)', role: 'secondary', percentEstimate: 10 },
      { muscleId: 'biceps-short-head', label: 'Biceps (Short Head)', role: 'secondary', percentEstimate: 10 },
      { muscleId: 'brachioradialis', label: 'Brachioradialis', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'wrist-extensors', label: 'Wrist Extensors', role: 'secondary', percentEstimate: 12 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Stabilize)', role: 'stabilizer', percentEstimate: 6 },
    ],
    vectorFrames: [
      {
        id: 'hammer-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Neutral grip (palms inward, thumbs forward/up), tall posture, elbows at sides.',
        svgComponentKey: 'hammer-setup',
      },
      {
        id: 'hammer-2',
        phaseLabel: '2. Mid-Curl',
        cueCaption: 'Keep dumbbells vertical like hammers while flexing strictly at the elbow joint.',
        svgComponentKey: 'hammer-mid',
      },
      {
        id: 'hammer-3',
        phaseLabel: '3. Top Hold',
        cueCaption: 'Pause 1s with thumbs facing shoulder height, zero torso lean, then lower over 3s.',
        svgComponentKey: 'hammer-top',
      },
    ],
    anatomyImage: {
      src: '/illustrations/hammer-curl.webp',
      alt: 'Medical-textbook style anatomical illustration of the dumbbell hammer curl showing primary biceps and brachialis in red, secondary brachioradialis forearms in orange, and stabilizing front delts in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 standing view • neutral grip',
    },
    formGuide: {
      summary:
        'A wrist-friendly neutral-grip curl emphasizing the brachialis and brachioradialis alongside the biceps for balanced upper-arm and forearm strength.',
      steps: [
        {
          title: 'Set a neutral handshake grip',
          instruction:
            'Stand tall holding a dumbbell in each hand beside your thighs with palms facing inward toward your body (thumbs pointing forward). Keep shoulders relaxed and down.',
        },
        {
          title: 'Curl straight forward in neutral plane',
          instruction:
            'Anchor your upper arms beside your ribs. Exhale and bend the elbows smoothly so the top thumb-side plate travels straight up toward the front of your shoulder — avoid rotating the palm upward.',
        },
        {
          title: 'Squeeze at top without wrist flopping',
          instruction:
            'Pause for 1 second near peak bend while keeping your wrist straight like holding a hammer firmly. Avoid leaning backward or drifting elbows high.',
        },
        {
          title: 'Lower steadily to straight arms',
          instruction:
            'Inhale and lower smoothly over 3 seconds back to full elbow extension before starting the next rep.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Dumbbells stay strictly vertical in a parallel plane — no twisting inward across the chest.' },
        { category: 'Grip', cue: 'Neutral palms-in grip held firmly so wrists never bend sideways under load.' },
        { category: 'Bracing', cue: 'Abs lightly braced and feet planted hip-width to prevent rocking.' },
        { category: 'Breathing', cue: 'Exhale curling up; inhale lowering down.' },
        { category: 'ROM', cue: 'Full straight-arm bottom stretch and crisp top pause.' },
      ],
      commonMistakes: [
        {
          mistake: 'Rotating wrists palm-up midway',
          whyItMatters: 'Turns the move back into a regular curl and reduces forearm brachioradialis emphasis.',
          fix: 'Keep thumbs pointing directly toward your shoulders throughout the entire rep.',
        },
        {
          mistake: 'Heaving heavier weights with shoulder/hip swing',
          whyItMatters: 'Neutral grip feels strong, tempting lifters to bounce heavier dumbbells.',
          fix: 'Keep shoulders quiet and control the full 3-second descent.',
        },
        {
          mistake: 'Flaring elbows out sideways',
          whyItMatters: 'Weakens leverage and strains the elbow tendon.',
          fix: 'Tuck upper arms softly near the sides of the ribcage.',
        },
      ],
      safetyNotes: [
        'Often more comfortable than palm-up curls for anyone with mild wrist or inner-elbow tightness.',
        'Keep grips centered on the handle so the weight does not twist downward.',
      ],
      easierVariant: 'Alternating Seated Hammer Curl with lighter dumbbells',
      harderVariant: 'Slow-tempo 4-second eccentric Hammer Curl or Cable Rope Hammer Curl',
    },
    relatedSlugs: ['dumbbell-bicep-curl', 'dumbbell-wrist-curl', 'dead-hang'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Hammer Curl',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/10/hammer-curl/',
      },
      {
        title: 'WeightTraining.Guide — Dumbbell Hammer Curl Guide',
        url: 'https://weighttraining.guide/exercises/dumbbell-hammer-curl/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'cable-tricep-pushdown',
    name: 'Cable Tricep Pushdown',
    altNames: ['Triceps Pressdown', 'Straight-Bar Cable Pushdown'],
    category: 'strength',
    primaryMuscle: 'triceps',
    bodyViews: ['back'],
    equipment: 'cable',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'push',
    grip: 'Overhand bar (or neutral rope), thumbs wrapped',
    starterPrescription: '3 × 12–15 reps',
    tempo: { eccentric: 2, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale pressing down to straight arms; inhale returning elbows to ~90°.',
    activations: [
      { muscleId: 'triceps-lateral-head', label: 'Triceps (Lateral Head)', role: 'primary', percentEstimate: 34 },
      { muscleId: 'triceps-long-head', label: 'Triceps (Long Head)', role: 'primary', percentEstimate: 26 },
      { muscleId: 'triceps-medial-head', label: 'Triceps (Medial Head)', role: 'primary', percentEstimate: 24 },
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors (Grip)', role: 'stabilizer', percentEstimate: 8 },
      { muscleId: 'abs', label: 'Abs (Posture)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'pushdown-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Face high pulley, slight forward lean, elbows pinned at ribs with forearms near 90°.',
        svgComponentKey: 'pushdown-setup',
      },
      {
        id: 'pushdown-2',
        phaseLabel: '2. Pushdown',
        cueCaption: 'Extend strictly at the elbow until arms are straight beside thighs; squeeze triceps 1s.',
        svgComponentKey: 'pushdown-press',
      },
      {
        id: 'pushdown-3',
        phaseLabel: '3. Return',
        cueCaption: 'Control bar upward over 2s just past 90° while keeping upper arms completely still.',
        svgComponentKey: 'pushdown-return',
      },
    ],
    anatomyImage: {
      src: '/illustrations/cable-tricep-pushdown.webp',
      alt: 'Medical-textbook style anatomical illustration of the cable tricep pushdown showing primary triceps horseshoe in red and stabilizing core and forearms in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 standing view • full extension',
    },
    formGuide: {
      summary:
        'A shoulder-friendly constant-tension cable isolation exercise targeting all three heads of the triceps with simple, repeatable elbow-hinge mechanics.',
      steps: [
        {
          title: 'Step up & pin your upper arms',
          instruction:
            'Attach a short straight bar (or rope) to a high cable pulley. Grasp overhand shoulder-width, step back one small step, hinge forward ~5–10° with soft knees, and lock your elbows cleanly beside your ribs.',
        },
        {
          title: 'Press straight down to extension',
          instruction:
            'Keeping your upper arms completely still like hinges, exhale and drive your hands straight down in front of your thighs until elbows reach full straight-arm lockout.',
        },
        {
          title: 'Pause & squeeze the triceps',
          instruction:
            'Hold the contracted bottom position for 1 full second without shrugging your shoulders up or letting the wrists bend awkwardly backward.',
        },
        {
          title: 'Return smoothly with tension',
          instruction:
            'Inhale and let the cable pull your forearms upward smoothly over 2 seconds to just past 90° (upper arms never rise away from your sides) before starting the next rep.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Elbows stay glued beside your ribs — only the forearm moves around the elbow hinge.' },
        { category: 'Grip', cue: 'Neutral, straight wrists stacked firmly behind the bar or rope handle.' },
        { category: 'Bracing', cue: 'Light core brace prevents leaning bodyweight down over the bar.' },
        { category: 'Breathing', cue: 'Exhale pressing down; inhale controlling back up.' },
        { category: 'ROM', cue: 'Return just past 90° elbow bend; achieve full smooth lockout at the bottom.' },
      ],
      commonMistakes: [
        {
          mistake: 'Leaning over and pushing with chest/bodyweight',
          whyItMatters: 'Turns an isolation tricep drill into a shoulder-and-chest dip cheat.',
          fix: 'Drop the pin weight and keep shoulders completely quiet and vertical.',
        },
        {
          mistake: 'Flaring elbows far forward or wide',
          whyItMatters: 'Reduces strict tricep tension and introduces awkward shoulder torque.',
          fix: 'Tuck elbows lightly at your sides throughout the entire set.',
        },
        {
          mistake: 'Letting the bar snap straight up toward the chin',
          whyItMatters: 'Releases cable tension and risks jarring the elbow at the top.',
          fix: 'Control the 2-second return smoothly to just above parallel forearms.',
        },
      ],
      safetyNotes: [
        'Use a rope attachment if the straight bar puts uncomfortable rotation strain on your wrists or elbows.',
        'Stand close enough to the pulley so the cable runs nearly straight vertically.',
      ],
      easierVariant: 'Lighter cable stack or resistance-band tricep pushdown anchored on a doorway',
      harderVariant: 'Split-rope pushdown flaring handles outward at bottom lockout, or single-arm pushdown',
    },
    relatedSlugs: ['overhead-dumbbell-tricep-extension', 'push-up', 'barbell-bench-press'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Triceps Pushdowns',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/185/triceps-pushdowns/',
      },
      {
        title: 'WeightTraining.Guide — Triceps Rope Push-Down Guide',
        url: 'https://weighttraining.guide/exercises/triceps-rope-push-down/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'overhead-dumbbell-tricep-extension',
    name: 'Overhead Dumbbell Tricep Extension',
    altNames: ['Two-Hand Overhead Extension', 'French Press (Standing)'],
    category: 'strength',
    primaryMuscle: 'triceps',
    bodyViews: ['back'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'push',
    grip: 'Diamond palms cupping underside of upper hex plate',
    starterPrescription: '3 × 10–12 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Inhale lowering dumbbell gently behind head; exhale extending tall overhead.',
    activations: [
      { muscleId: 'triceps-long-head', label: 'Triceps (Long Head)', role: 'primary', percentEstimate: 44 },
      { muscleId: 'triceps-lateral-head', label: 'Triceps (Lateral Head)', role: 'primary', percentEstimate: 20 },
      { muscleId: 'triceps-medial-head', label: 'Triceps (Medial Head)', role: 'primary', percentEstimate: 18 },
      { muscleId: 'abs', label: 'Abs (Anti-Arch)', role: 'stabilizer', percentEstimate: 12 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Stabilize)', role: 'stabilizer', percentEstimate: 6 },
    ],
    vectorFrames: [
      {
        id: 'ohtricep-1',
        phaseLabel: '1. Overhead Start',
        cueCaption: 'Arms straight overhead cupping top plate, ribs stacked over pelvis, elbows close.',
        svgComponentKey: 'ohtricep-setup',
      },
      {
        id: 'ohtricep-2',
        phaseLabel: '2. Deep Stretch',
        cueCaption: 'Bend elbows calmly lowering dumbbell behind head (~90°+ bend); pause 1s stretched.',
        svgComponentKey: 'ohtricep-stretch',
      },
      {
        id: 'ohtricep-3',
        phaseLabel: '3. Press Tall',
        cueCaption: 'Drive straight back up squeezing triceps without flaring elbows wide or arching back.',
        svgComponentKey: 'ohtricep-press',
      },
    ],
    anatomyImage: {
      src: '/illustrations/overhead-dumbbell-tricep-extension.webp',
      alt: 'Medical-textbook style anatomical illustration of the overhead dumbbell tricep extension from rear view highlighting primary long-head triceps in red and stabilizing core and shoulders in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 standing view • stretched bottom',
    },
    formGuide: {
      summary:
        'An overhead elbow-extension drill placing the long head of the triceps in a deep stretched position for balanced upper-arm development.',
      steps: [
        {
          title: 'Cup the dumbbell safely overhead',
          instruction:
            'Stand tall (or sit on an upright bench) feet hip-width apart. Make a diamond shape with both hands underneath the top plate of one dumbbell and carefully press it straight overhead.',
        },
        {
          title: 'Stack ribs & frame the head',
          instruction:
            'Tuck your lower ribs gently down over your hips and lightly squeeze your glutes. Keep your upper arms nearly vertical beside your ears with elbows pointed forward rather than flared far out.',
        },
        {
          title: 'Lower behind the head into a stretch',
          instruction:
            'Inhale and bend strictly at the elbows to lower the dumbbell smoothly behind your head until you feel a comfortable, deep stretch down the back of both upper arms. Pause for 1 second.',
        },
        {
          title: 'Extend smoothly back to top',
          instruction:
            'Exhale and straighten your elbows to press the dumbbell straight back toward the ceiling, keeping your upper arms quiet before starting the next rep.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Upper arms remain vertical framing the head — minimize elbows flaring wide.' },
        { category: 'Grip', cue: 'Wrap thumbs securely around the inner handle shaft / plate edge so the weight cannot slip.' },
        { category: 'Bracing', cue: 'Ribs stay knitted down so the lower back never bows backward under overhead load.' },
        { category: 'Breathing', cue: 'Inhale lowering into the stretch; exhale extending upward.' },
        { category: 'ROM', cue: 'Smooth controlled lower behind the head with a 1-second bottom pause.' },
      ],
      commonMistakes: [
        {
          mistake: 'Arching the lower back aggressively',
          whyItMatters: 'Strains the lumbar spine when shoulder mobility or core bracing runs short.',
          fix: 'Lighten the dumbbell and sit on a short upright back-supported bench while bracing abs.',
        },
        {
          mistake: 'Flaring elbows straight sideways like wings',
          whyItMatters: 'Creates awkward shoulder rotation and leaks tricep leverage.',
          fix: 'Keep elbows angled closer to head width and forward in the natural plane.',
        },
        {
          mistake: 'Using heavy momentum to bounce off the bottom',
          whyItMatters: 'Stresses the elbow tendon near the back of the head.',
          fix: 'Use a smooth 3-second descent and dead 1-second bottom pause.',
        },
      ],
      safetyNotes: [
        'Double-check dumbbell collars/plates before holding weight above your head.',
        'If overhead elbow discomfort arises, reduce stretch depth slightly or perform single-arm with a lighter dumbbell.',
      ],
      easierVariant: 'Seated Overhead Extension with back support or Cable Overhead Rope Extension',
      harderVariant: 'Single-Arm Overhead Dumbbell Extension for stricter core and symmetry work',
    },
    relatedSlugs: ['cable-tricep-pushdown', 'dumbbell-overhead-press', 'push-up'],
    sources: [
      {
        title: 'WeightTraining.Guide — Standing Dumbbell Overhead Triceps Extension',
        url: 'https://weighttraining.guide/exercises/standing-dumbbell-overhead-triceps-extension/',
      },
      {
        title: 'ACE Fitness Exercise Library — Triceps Extension',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/74/triceps-extension/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'dead-hang',
    name: 'Dead Hang',
    altNames: ['Bar Hang', 'Passive / Active Bar Hang'],
    category: 'strength',
    primaryMuscle: 'wrist-flexors',
    bodyViews: ['front', 'back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'isometric',
    grip: 'Full overhand wrap around pull-up bar, shoulder-width',
    starterPrescription: '3 × 20–40 sec holds',
    tempo: { eccentric: 1, bottomPause: 30, concentric: 1, topPause: 0 },
    breathing: 'Slow, calm nasal or steady breaths while hanging tall without clenching your jaw.',
    activations: [
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors', role: 'primary', percentEstimate: 62 },
      { muscleId: 'lats', label: 'Lats', role: 'secondary', percentEstimate: 24 },
      { muscleId: 'lower-traps', label: 'Lower Traps (Scapular Control)', role: 'stabilizer', percentEstimate: 14 },
    ],
    vectorFrames: [
      {
        id: 'deadhang-1',
        phaseLabel: '1. Grip Bar',
        cueCaption: 'Step up from box/bench, wrap thumbs securely overhand shoulder-width around bar.',
        svgComponentKey: 'deadhang-grip',
      },
      {
        id: 'deadhang-2',
        phaseLabel: '2. Controlled Hang',
        cueCaption: 'Lower feet smoothly off support; breathe steadily while gripping firmly (passive or active shoulders).',
        svgComponentKey: 'deadhang-hang',
      },
      {
        id: 'deadhang-3',
        phaseLabel: '3. Safe Step-Down',
        cueCaption: 'Regain bench or bend knees lightly before releasing grip — avoid jarring drops.',
        svgComponentKey: 'deadhang-release',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dead-hang.webp',
      alt: 'Medical-textbook style anatomical illustration of a bar dead hang highlighting primary forearms and grip flexors in red, secondary lats in orange, and shoulder stabilizers in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 full-body hanging view',
    },
    formGuide: {
      summary:
        'A foundational isometric bodyweight hold that builds forearm grip endurance, pull-up readiness, and gentle overhead shoulder/spinal decompression.',
      steps: [
        {
          title: 'Use a step & set a full grip',
          instruction:
            'Stand beneath a sturdy pull-up bar (use a box or bench if needed so you do not have to jump awkwardly). Grasp the bar overhand about shoulder-width apart with thumbs wrapped securely around.',
        },
        {
          title: 'Ease smoothly into full weight',
          instruction:
            'Keep arms straight and gradually shift your bodyweight off the step so legs hang relaxed beneath your hips (lightly engage abs so your body does not swing forward and backward).',
        },
        {
          title: 'Hold calm posture & breathe',
          instruction:
            'For grip + shoulder prep, lightly pack shoulders down away from your ears (active hang) OR relax calmly if your shoulders feel healthy for a gentle stretch (passive hang). Keep breathing smoothly.',
        },
        {
          title: 'Step down safely before grip slips',
          instruction:
            'Stop while you still have a little grip reserve left. Place feet back onto the step or drop straight down a short distance onto bent knees.',
        },
      ],
      properFormChecklist: [
        { category: 'Grip', cue: 'Wrap thumbs fully around the bar; chalk or dry hands help prevent skin tearing.' },
        { category: 'Alignment', cue: 'Keep body quiet and vertical — avoid swinging or excessive lower-back arch.' },
        { category: 'Breathing', cue: 'Slow, rhythmic breathing prevents tension spikes during longer holds.' },
        { category: 'ROM', cue: 'Build gradually from 15–20 seconds up toward 45–60 seconds cleanly.' },
      ],
      commonMistakes: [
        {
          mistake: 'Jumping frantically to catch a high bar',
          whyItMatters: 'Yanks cold shoulder joints and increases skin blisters.',
          fix: 'Use a sturdy step or bench to set a clean grip before lowering into the hang.',
        },
        {
          mistake: 'Holding your breath with a rigid tense neck',
          whyItMatters: 'Spikes perceived fatigue and cuts hang duration short.',
          fix: 'Exhale slowly through your nose and keep your jaw and face relaxed.',
        },
        {
          mistake: 'Ignoring shoulder instability on relaxed hangs',
          whyItMatters: 'Pure passive hangs can bother people with prior shoulder dislocations.',
          fix: 'Use an active hang (shoulders gently pulled down away from ears) or keep toes lightly touching the floor.',
        },
      ],
      safetyNotes: [
        'Skip relaxed passive hangs if you have a history of shoulder instability or acute rotator-cuff pain — ask a clinician first.',
        'If palms pinch, rest the bar closer to the base of your fingers rather than deep in the palm pad.',
      ],
      easierVariant: 'Toe-Assisted Dead Hang (keep feet lightly grounded to offload 30–50% of bodyweight)',
      harderVariant: 'Active Scapular Hang, Towel-Grip Hang, or 1-Arm Assisted Hang',
    },
    relatedSlugs: ['dumbbell-wrist-curl', 'lat-pulldown', 'plank'],
    sources: [
      {
        title: 'Healthline — Dead Hang: Benefits, How To, and Variations',
        url: 'https://www.healthline.com/health/fitness/dead-hang',
      },
      {
        title: 'ACE Fitness — The Truth Behind the Trends (Dead Hangs)',
        url: 'https://www.acefitness.org/resources/pros/expert-articles/june-2025/the-truth-behind-the-trends/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'dumbbell-wrist-curl',
    name: 'Dumbbell Wrist Curl',
    altNames: ['Seated Wrist Flexion Curl', 'Forearm Wrist Curl'],
    category: 'strength',
    primaryMuscle: 'wrist-flexors',
    bodyViews: ['front'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Underhand (palms up), forearms resting on thighs or flat bench',
    starterPrescription: '3 × 15–20 reps',
    tempo: { eccentric: 2, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale curling knuckles up smoothly; inhale rolling slowly down into stretch.',
    activations: [
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors', role: 'primary', percentEstimate: 90 },
      { muscleId: 'biceps', label: 'Biceps (Brace)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'wristcurl-1',
        phaseLabel: '1. Forearm Rest',
        cueCaption: 'Seated tall, forearms braced flat on thighs/bench, wrists hanging freely just past edge.',
        svgComponentKey: 'wristcurl-stretch',
      },
      {
        id: 'wristcurl-2',
        phaseLabel: '2. Curl Up',
        cueCaption: 'Exhale and curl dumbbells upward purely through the wrists — elbows stay glued down.',
        svgComponentKey: 'wristcurl-curl',
      },
      {
        id: 'wristcurl-3',
        phaseLabel: '3. Controlled Lower',
        cueCaption: 'Lower gently into a controlled finger-tip stretch over 2s with zero bouncing.',
        svgComponentKey: 'wristcurl-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-wrist-curl.webp',
      alt: 'Medical-textbook style anatomical illustration of seated dumbbell wrist curls highlighting primary wrist flexor forearms in red and stabilizing biceps in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 seated closeup view • peak curl',
    },
    formGuide: {
      summary:
        'A simple high-rep isolation exercise strengthening the underside wrist-flexor muscles of the forearm for carry, pull, and everyday grip resilience.',
      steps: [
        {
          title: 'Anchor forearms flat',
          instruction:
            'Sit upright on a flat bench holding light dumbbells palm-up. Rest the backs of both forearms solidly along your thighs (or across a bench top) with wrists hanging freely just beyond your knees.',
        },
        {
          title: 'Lower gently into a controlled stretch',
          instruction:
            'Keeping your forearms pressed flat, inhale and slowly let the dumbbells lower downward toward the floor — optionally letting them roll gently toward your fingertips without losing control.',
        },
        {
          title: 'Curl wrists cleanly upward',
          instruction:
            'Exhale and curl your fingers closed, then flex your wrists smoothly upward as high as comfortably possible without lifting your elbows off your thighs.',
        },
        {
          title: 'Pause & repeat strictly',
          instruction:
            'Hold the peak squeeze for 1 full second, then lower steadily over 2 seconds into the next smooth rep.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Forearms and elbows remain anchored down — only the wrists and hands move.' },
        { category: 'Grip', cue: 'Use modest weight you can control cleanly all the way back from fingertips.' },
        { category: 'Breathing', cue: 'Steady natural breathing — exhale on the upward wrist curl.' },
        { category: 'ROM', cue: 'Controlled gentle bottom extension + full comfortable top flexion.' },
      ],
      commonMistakes: [
        {
          mistake: 'Using heavy dumbbells and jerking elbows upward',
          whyItMatters: 'Recruits biceps instead of isolating the small wrist flexors.',
          fix: 'Switch to lighter dumbbells and glue forearms firmly against your thighs.',
        },
        {
          mistake: 'Dropping the weight too fast into extreme wrist bend',
          whyItMatters: 'Overloads wrist tendons and causes anterior wrist soreness.',
          fix: 'Control every millimeter of the 2-second lowering phase.',
        },
      ],
      safetyNotes: [
        'Start very light (2–5 kg / 5–10 lb) and favor 15–20 crisp reps — forearm tendons adapt slower than large muscles.',
        'Balance flexion work occasionally with light wrist extensions (palms down) to avoid elbow imbalance.',
      ],
      easierVariant: 'Single-Arm Seated Wrist Curl using a very light dumbbell or water bottle',
      harderVariant: 'Barbell Wrist Curl over a flat bench or slow 3-second eccentric reps',
    },
    relatedSlugs: ['dead-hang', 'hammer-curl', 'dumbbell-bicep-curl'],
    sources: [
      {
        title: 'WeightTraining.Guide — Seated Dumbbell Wrist Curl',
        url: 'https://weighttraining.guide/exercises/seated-dumbbell-wrist-curl/',
      },
      {
        title: 'ACE Fitness Exercise Library — Wrist Curl (Flexion)',
        url: 'https://www.acefitness.org/education-and-resources/lifestyle/exercise-library/30/wrist-curl-flexion/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'dumbbell-reverse-wrist-curl',
    name: 'Dumbbell Reverse Wrist Curl',
    altNames: ['Overhand Wrist Extension Curl', 'Seated Reverse Wrist Curl'],
    category: 'strength',
    primaryMuscle: 'wrist-extensors',
    bodyViews: ['back'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Overhand (pronated, palms down), forearms resting flat on thighs or bench',
    starterPrescription: '3 × 15–20 light reps',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale extending knuckles upward smoothly; inhale lowering steadily under control.',
    activations: [
      { muscleId: 'wrist-extensors', label: 'Wrist Extensors', role: 'primary', percentEstimate: 90 },
      { muscleId: 'brachioradialis', label: 'Brachioradialis (Stabilize)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'revwrist-1',
        phaseLabel: '1. Pronated Rest',
        cueCaption: 'Seated tall, forearms braced flat palm-down on thighs/bench, wrists hanging freely past knees.',
        svgComponentKey: 'revwrist-stretch',
      },
      {
        id: 'revwrist-2',
        phaseLabel: '2. Extend Up',
        cueCaption: 'Exhale and lift the backs of your hands straight up purely through wrists; hold 1s.',
        svgComponentKey: 'revwrist-lift',
      },
      {
        id: 'revwrist-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower gently over 3 seconds back down into wrist flexion without lifting elbows.',
        svgComponentKey: 'revwrist-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-reverse-wrist-curl.webp',
      alt: 'Medical-textbook style anatomical illustration of seated dumbbell reverse wrist curls highlighting primary outer forearm wrist extensors in red and stabilizing brachioradialis in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 seated closeup view • palm-down extension',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A light, targeted forearm-extension drill strengthening the outer wrist extensors with stabilizing brachioradialis support to balance heavy gripping and palm-up wrist curl work.',
      steps: [
        {
          title: 'Rest forearms palm-down flat',
          instruction:
            'Sit upright on a flat bench holding light dumbbells with an overhand (palms-down) grip. Rest both forearms flat along your thighs (or across a flat bench edge while kneeling) so your wrists hang freely past the support edge.',
        },
        {
          title: 'Start in gentle wrist flexion',
          instruction:
            'Keep elbows firmly pinned down and allow the backs of your hands to lower smoothly toward the floor into a comfortable starting stretch without letting the dumbbells slip from your fingers.',
        },
        {
          title: 'Lift knuckles purely through the wrist',
          instruction:
            'Exhale and extend your wrists straight upward, pulling your knuckles toward the ceiling as high as comfortably possible while keeping your forearms completely glued down.',
        },
        {
          title: 'Pause & lower steadily',
          instruction:
            'Hold the peak squeeze for 1 second, then inhale and lower smoothly over 3 seconds back to the bottom stretch before repeating.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Forearms and elbows remain pressed completely flat — zero arm bouncing.' },
        { category: 'Grip', cue: 'Pronated (palms-down) grip using very light weights you control cleanly with thumbs wrapped.' },
        { category: 'Stance', cue: 'Feet planted flat shoulder-width apart with chest tall and shoulders relaxed.' },
        { category: 'Breathing', cue: 'Exhale extending wrists upward; inhale during the controlled 3-second lower.' },
        { category: 'ROM', cue: 'Smooth controlled range without forcing painful wrist compression at either end.' },
      ],
      commonMistakes: [
        {
          mistake: 'Using heavy weights that bounce off the bottom',
          whyItMatters: 'Wrist extensors are small endurance muscles and heavy jerks irritate outer-elbow tendons.',
          fix: 'Start with 2–5 lb (1–2.5 kg) dumbbells and aim for strict 15–20 controlled reps.',
        },
        {
          mistake: 'Lifting forearms or shoulders to yank the weight up',
          whyItMatters: 'Shifts effort away from the forearm extensors into biceps and upper arms.',
          fix: 'Rest your free hand lightly atop the working forearm (single-arm) or glue both forearms down.',
        },
        {
          mistake: 'Doing wrist work before heavy rows or pulls',
          whyItMatters: 'Fatigued forearms become the limiting bottleneck on compound back lifts.',
          fix: 'Schedule wrist extensions cleanly at the end of your workout.',
        },
      ],
      safetyNotes: [
        'Start lighter than you think — extensor tendons adapt slower than palm-up wrist flexors.',
        'Stop immediately if sharp discomfort appears at the outer bony knob of the elbow (lateral epicondyle).',
      ],
      easierVariant: 'Single-Arm Seated Reverse Wrist Curl with a 1–3 lb dumbbell or soup can',
      harderVariant: 'EZ-Bar / Barbell Reverse Wrist Curl over a flat bench with 3-second eccentrics',
    },
    relatedSlugs: ['dumbbell-wrist-curl', 'hammer-curl', 'dead-hang'],
    sources: [
      {
        title: 'WeightTraining.Guide — Dumbbell Reverse Wrist Curl Over Bench',
        url: 'https://weighttraining.guide/exercises/dumbbell-reverse-wrist-curl-over-bench/',
      },
      {
        title: 'ACE Fitness Exercise Library — Wrist Curl (Extension)',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/29/wrist-curl-extension/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
];
