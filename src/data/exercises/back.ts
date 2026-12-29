import type { Exercise } from '../../types/exercise';

export const BACK_EXERCISES: Exercise[] = [
  {
    slug: 'one-arm-dumbbell-row',
    name: 'One-Arm Dumbbell Row',
    altNames: ['Single-Arm Dumbbell Row', 'Bench-Supported Dumbbell Row'],
    category: 'strength',
    primaryMuscle: 'lats',
    bodyViews: ['back'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'pull',
    grip: 'Neutral (palm facing inward toward torso)',
    starterPrescription: '3 × 10–12 reps / side',
    tempo: { eccentric: 2, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale while driving the elbow toward your hip; inhale on the controlled stretch down.',
    activations: [
      { muscleId: 'lats', label: 'Lats', role: 'primary', percentEstimate: 48 },
      { muscleId: 'rhomboids-mid-back', label: 'Rhomboids & Mid Back', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'biceps', label: 'Biceps', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'posterior-deltoid', label: 'Rear Deltoid', role: 'secondary', percentEstimate: 12 },
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors (Grip)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'row-1',
        phaseLabel: '1. Setup',
        cueCaption: 'One knee & hand planted on bench, neutral flat spine near parallel, arm hanging straight.',
        svgComponentKey: 'row-setup',
      },
      {
        id: 'row-2',
        phaseLabel: '2. Arc Pull',
        cueCaption: 'Sweep elbow back toward your hip pocket in a slight J-arc while squeezing shoulder blade.',
        svgComponentKey: 'row-pull',
      },
      {
        id: 'row-3',
        phaseLabel: '3. Lower',
        cueCaption: 'Lower over 2 seconds back into a full shoulder-blade stretch with zero torso twisting.',
        svgComponentKey: 'row-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/one-arm-dumbbell-row.webp',
      alt: 'Medical-textbook style anatomical illustration of a one-arm dumbbell row on a bench highlighting primary lats and upper back in red, secondary biceps and rear delt in orange, and stabilizing forearms and core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 side view • peak pull',
    },
    formGuide: {
      summary:
        'A supported unilateral pulling staple that targets the lats, rhomboids, and mid-back while reducing lower-back stress and correcting left-to-right imbalances.',
      steps: [
        {
          title: 'Build a three-point tripod base',
          instruction:
            'Place your non-working knee and corresponding hand firmly on a flat bench, stacking shoulder over wrist. Plant your working-side foot securely on the floor slightly out and back for balance.',
        },
        {
          title: 'Set a flat, braced spine',
          instruction:
            'Hinge forward from the hips until your torso sits roughly parallel to the floor with a natural neutral spine. Hold the dumbbell straight down beneath your shoulder with the arm fully extended.',
        },
        {
          title: 'Drive the elbow back toward the hip',
          instruction:
            'Think of your hand as a hook. Exhale and sweep your elbow back and up in a gentle J-arc toward your hip pocket or lower ribs, squeezing your shoulder blade toward your spine at the top.',
        },
        {
          title: 'Lower into a clean lat stretch',
          instruction:
            'Hold briefly at the top without twisting your chest open, then inhale and lower the weight smoothly over 2 seconds until your shoulder blade protracts into a gentle bottom stretch. Match reps on both sides.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Torso remains square and near parallel to the bench with a flat neutral back.' },
        { category: 'Grip', cue: 'Grip centered on the handle with neutral wrist (optional thumb-over hook grip if forearms tire early).' },
        { category: 'Bracing', cue: 'Gently press the bench away with your support hand to lock the opposite shoulder stable.' },
        { category: 'Breathing', cue: 'Exhale smoothly as the elbow pulls back; inhale on the controlled eccentric stretch.' },
        { category: 'ROM', cue: 'Allow full shoulder-blade reach at the bottom; drive elbow just past the torso line at the top.' },
      ],
      commonMistakes: [
        {
          mistake: 'Heaving or twisting the torso sideways',
          whyItMatters: 'Momentum steals tension from the lats and loads the lumbar spine unevenly.',
          fix: 'Drop the weight slightly and keep both shoulders aimed straight toward the floor.',
        },
        {
          mistake: 'Pulling straight up to the chest/armpit',
          whyItMatters: 'Shifts too much work to the biceps and upper traps instead of the lats.',
          fix: 'Sweep the elbow down and back toward your pants pocket.',
        },
        {
          mistake: 'Cutting the bottom stretch short',
          whyItMatters: 'Skips the deepest stretched position of the back musculature.',
          fix: 'Pause 1 full second at complete arm hang before starting the next rep.',
        },
      ],
      safetyNotes: [
        'Start every set with your weaker arm and match that exact rep count on your stronger arm.',
        'Avoid rounding the lower back when picking up or setting down heavier dumbbells.',
      ],
      easierVariant: 'Lighter Chest-Supported Dumbbell Row on an incline bench',
      harderVariant: '2-second top squeeze pause or slow 3-second eccentric lower',
    },
    relatedSlugs: ['lat-pulldown', 'push-up', 'barbell-back-squat'],
    sources: [
      {
        title: 'WeightTraining.Guide — Bent-Over Dumbbell Row Instructions',
        url: 'https://weighttraining.guide/exercises/bent-over-dumbbell-row/',
      },
      {
        title: 'Legion Athletics — One-Arm Dumbbell Row Form & Tips',
        url: 'https://legionathletics.com/exercises/one-arm-dumbbell-row/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'lat-pulldown',
    name: 'Lat Pulldown',
    altNames: ['Front Cable Pulldown', 'Wide-Grip Lat Pulldown'],
    category: 'strength',
    primaryMuscle: 'lats',
    bodyViews: ['back'],
    equipment: 'cable',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'pull',
    grip: 'Overhand, slightly wider than shoulder-width',
    starterPrescription: '3 × 10–12 reps',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale while pulling the bar down to upper chest; inhale guiding it back up.',
    activations: [
      { muscleId: 'lats', label: 'Lats', role: 'primary', percentEstimate: 60 },
      { muscleId: 'biceps', label: 'Biceps', role: 'secondary', percentEstimate: 22 },
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors (Grip)', role: 'secondary', percentEstimate: 10 },
      { muscleId: 'abs', label: 'Abs (Brace)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'pulldown-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Thighs locked snugly under pads, arms fully extended overhead for a tall lat stretch.',
        svgComponentKey: 'pulldown-setup',
      },
      {
        id: 'pulldown-2',
        phaseLabel: '2. Pull to Chest',
        cueCaption: 'Slight ~10–15° lean back; pull bar IN FRONT of chin to upper chest driving elbows down.',
        svgComponentKey: 'pulldown-pull',
      },
      {
        id: 'pulldown-3',
        phaseLabel: '3. Return',
        cueCaption: 'Control the bar upward over 3 seconds to full overhead extension without shrugging hard.',
        svgComponentKey: 'pulldown-return',
      },
    ],
    anatomyImage: {
      src: '/illustrations/lat-pulldown.webp',
      alt: 'Medical-textbook style anatomical illustration of a seated front lat pulldown from rear three-quarter view showing primary back and lats in red, secondary rear delts and arms in orange, and stabilizing forearms and core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 seated view • mid-pull',
    },
    formGuide: {
      summary:
        'A foundational vertical cable pull ideal for developing lat width, upper-back strength, and shoulder-blade depression mechanics — the best stepping stone toward pull-ups.',
      steps: [
        {
          title: 'Secure the thigh pad & grip width',
          instruction:
            'Adjust the thigh pad tight enough that your legs stay anchored when pulling. Stand to grasp the bar overhand slightly wider than shoulder-width, then sit down cleanly under the pad with feet flat.',
        },
        {
          title: 'Set posture & slight lean',
          instruction:
            'Start tall with arms straight overhead so your lats gently stretch. Lift your chest slightly and lean your torso back a modest 10–15° — just enough to clear your chin as the bar travels down.',
        },
        {
          title: 'Drive elbows down to upper chest',
          instruction:
            'Initiate by depressing your shoulder blades down away from your ears, then exhale and drive your elbows straight down toward your side pockets until the bar reaches your collarbone/upper chest.',
        },
        {
          title: 'Control the upward stretch',
          instruction:
            'Hold briefly without rounding forward, then inhale and let the bar glide smoothly upward over 3 seconds until elbows straighten completely again before starting the next rep.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Pull the bar strictly IN FRONT of your face to the upper chest — never behind the neck.' },
        { category: 'Grip', cue: 'Overhand grip ~1.2–1.5× shoulder width; wrists stay neutral and aligned under the bar.' },
        { category: 'Bracing', cue: 'Keep your ribcage tall and avoid rocking backward past ~15°.' },
        { category: 'Breathing', cue: 'Exhale smoothly during the pull down; inhale steadily as the cable rises.' },
        { category: 'ROM', cue: 'Full straight-arm overhead stretch at top; bar grazes collarbone area at bottom.' },
      ],
      commonMistakes: [
        {
          mistake: 'Pulling behind the neck',
          whyItMatters: 'Forces extreme shoulder external rotation and pushes the head awkwardly forward.',
          fix: 'Always lean back ~10–15° and pull straight to the upper chest/collarbone.',
        },
        {
          mistake: 'Using bodyweight momentum to swing the stack',
          whyItMatters: 'Turns the pulldown into a seated lower-back row and cheats the lats.',
          fix: 'Lighten the pin weight and keep your torso angle locked from rep start to finish.',
        },
        {
          mistake: 'Shrugging elbows backward with bent wrists',
          whyItMatters: 'Shifts load onto forearms and biceps instead of the back.',
          fix: 'Cue dragging your elbows straight down into your back pockets.',
        },
      ],
      safetyNotes: [
        'Use a pin weight you can control smoothly on the 3-second return — avoid slamming the weight stack.',
        'If shoulder impingement flares on wide grips, narrow slightly or switch to a neutral-grip handle.',
      ],
      easierVariant: 'Lighter cable weight or neutral-grip V-bar pulldown',
      harderVariant: 'Assisted or Bodyweight Pull-Up, or 2-second bottom squeeze pause',
    },
    relatedSlugs: ['one-arm-dumbbell-row', 'barbell-bench-press', 'dumbbell-overhead-press'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Seated Lat Pulldown',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/158/seated-lat-pulldown/',
      },
      {
        title: 'ExRx.net — Cable Pulldown (Lat Pulldown) Guide',
        url: 'https://exrx.net/WeightExercises/LatissimusDorsi/CBPulldown',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'bird-dog',
    name: 'Bird-Dog',
    altNames: ['Quadruped Opposite Arm & Leg Raise', 'Kneeling Bird-Dog'],
    category: 'strength',
    primaryMuscle: 'lower-back',
    bodyViews: ['back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'isometric',
    grip: 'Palms flat on mat under shoulders, knees under hips',
    starterPrescription: '3 × 8 slow holds / side',
    tempo: { eccentric: 2, bottomPause: 3, concentric: 2, topPause: 1 },
    breathing: 'Slow controlled breaths while holding extension — avoid holding breath.',
    activations: [
      { muscleId: 'lower-back', label: 'Lower Back (Erectors)', role: 'primary', percentEstimate: 48 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'secondary', percentEstimate: 27 },
      { muscleId: 'abs', label: 'Abs (Anti-Rotation)', role: 'stabilizer', percentEstimate: 25 },
    ],
    vectorFrames: [
      {
        id: 'birddog-1',
        phaseLabel: '1. Tabletop Base',
        cueCaption: 'Hands directly under shoulders, knees under hips, spine neutral and level like a table.',
        svgComponentKey: 'birddog-setup',
      },
      {
        id: 'birddog-2',
        phaseLabel: '2. Reach & Hold',
        cueCaption: 'Extend opposite arm & leg straight out to hip/shoulder height without arching or twisting.',
        svgComponentKey: 'birddog-reach',
      },
      {
        id: 'birddog-3',
        phaseLabel: '3. Controlled Return',
        cueCaption: 'Pause 3s long & steady, then return softly under control before switching diagonals.',
        svgComponentKey: 'birddog-return',
      },
    ],
    anatomyImage: {
      src: '/illustrations/bird-dog.webp',
      alt: 'Medical-textbook style anatomical illustration of the quadruped bird-dog exercise highlighting primary lower back erectors in red, secondary glutes in orange, and anti-rotation core stabilizers in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 kneeling view • full extension hold',
    },
    formGuide: {
      summary:
        'A low-impact floor stability drill strengthening the spinal erectors, glutes, and deep core against lower-back arching and twisting.',
      steps: [
        {
          title: 'Set a square tabletop base',
          instruction:
            'Start on all fours on a mat with wrists directly beneath shoulders, knees beneath hips, and toes tucked lightly (or tops of feet flat). Lengthen your crown forward so your neck aligns with a neutral spine.',
        },
        {
          title: 'Brace lightly before lifting',
          instruction:
            'Gently draw your lower ribs up toward your spine and imagine balancing a cup of water across your lower back so your pelvis stays completely level.',
        },
        {
          title: 'Reach opposite arm forward & heel back',
          instruction:
            'Exhale slowly as you slide one arm straight forward (thumb up) and push the opposite heel straight back until both limbs reach roughly torso height — prioritize length over height.',
        },
        {
          title: 'Hold 3 seconds & return softly',
          instruction:
            'Squeeze the raised glute gently and breathe calmly during a 3-second hold, keeping hips square to the floor. Lower quietly back to tabletop before switching sides.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Hips and shoulders remain square to the floor — zero pelvic tilting sideways.' },
        { category: 'Bracing', cue: 'Abs gently engaged so the lower back never dips into an arch when the leg extends.' },
        { category: 'Breathing', cue: 'Steady calm breathing during the 3-second extension hold.' },
        { category: 'ROM', cue: 'Stop the heel at hip height — lifting higher almost always twists or arches the spine.' },
      ],
      commonMistakes: [
        {
          mistake: 'Kicking the back leg too high and arching the lower back',
          whyItMatters: 'Replaces glute/erector stability with lumbar compression.',
          fix: 'Push the heel straight backward as if pressing into a wall behind you.',
        },
        {
          mistake: 'Opening the hip sideways toward the ceiling',
          whyItMatters: 'Defeats the anti-rotation training stimulus.',
          fix: 'Keep toes pointed straight down toward the floor throughout the hold.',
        },
        {
          mistake: 'Rushing repetitions quickly',
          whyItMatters: 'Removes stability feedback and balance control.',
          fix: 'Hold each extension for a crisp 3-second count.',
        },
      ],
      safetyNotes: [
        'Use a folded towel or thicker pad under your knees for joint comfort.',
        'One of the safest foundational lower-back drills for warm-ups and desk-posture care.',
      ],
      easierVariant: 'Single-Limb Reach (extend only one leg or one arm at a time while bracing)',
      harderVariant: 'Elbow-to-Knee Bird-Dog Crunch or Banded Resistance Bird-Dog',
    },
    relatedSlugs: ['45-back-extension', 'dead-bug', 'plank'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Bird Dog',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/14/bird-dog/',
      },
      {
        title: 'NASM Exercise Library — Bird Dog',
        url: 'https://www.nasm.org/resources/exercise-library/bird-dog',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: '45-back-extension',
    name: '45° Back Extension',
    altNames: ['Roman Chair Hyperextension', '45-Degree Hyperextension'],
    category: 'strength',
    primaryMuscle: 'lower-back',
    bodyViews: ['back'],
    equipment: 'machine',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'hinge',
    grip: 'Arms crossed lightly across chest',
    starterPrescription: '3 × 10–15 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Inhale hinging down with control; exhale lifting to a neutral straight line.',
    activations: [
      { muscleId: 'lower-back', label: 'Lower Back (Erectors)', role: 'primary', percentEstimate: 45 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'secondary', percentEstimate: 30 },
      { muscleId: 'hamstrings', label: 'Hamstrings', role: 'secondary', percentEstimate: 25 },
    ],
    vectorFrames: [
      {
        id: 'backext-1',
        phaseLabel: '1. Pad Setup',
        cueCaption: 'Hip pad set just below hip creases so pelvis hinges freely; heels locked flat under rollers.',
        svgComponentKey: 'backext-setup',
      },
      {
        id: 'backext-2',
        phaseLabel: '2. Hinge Down',
        cueCaption: 'Lower steadily over 3s with neutral chest & neck until feeling a mild hamstring stretch.',
        svgComponentKey: 'backext-hinge',
      },
      {
        id: 'backext-3',
        phaseLabel: '3. Straight Top',
        cueCaption: 'Squeeze glutes & lift to a straight head-to-heel line — never arch backward past neutral.',
        svgComponentKey: 'backext-top',
      },
    ],
    anatomyImage: {
      src: '/illustrations/45-back-extension.webp',
      alt: 'Medical-textbook style anatomical illustration of the 45-degree back extension on a Roman chair highlighting primary lower back erectors in red and secondary glutes and hamstrings in orange.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 view • neutral top alignment',
    },
    formGuide: {
      summary:
        'A Roman-chair posterior-chain hinge building lower-back endurance, glute lockout strength, and hamstring tension without heavy axial spinal compression.',
      steps: [
        {
          title: 'Set pad just below your hip crease',
          instruction:
            'Adjust the angled thigh pad so its upper edge sits comfortably 1–2 inches below your hip bones — never across your stomach — giving your hips complete room to bend. Lock heels securely beneath the ankle rollers.',
        },
        {
          title: 'Cross arms & align spine',
          instruction:
            'Start tall forming one straight diagonal line from head through heels. Cross your arms across your chest and tuck your chin lightly so your gaze stays in line with your torso.',
        },
        {
          title: 'Hinge downward under control',
          instruction:
            'Inhale and hinge smoothly forward at the hips over 3 seconds until your torso drops roughly 60–90° or until you feel a clear, comfortable hamstring stretch (keep back neutral or gently controlled).',
        },
        {
          title: 'Squeeze glutes up to straight neutral',
          instruction:
            'Exhale and extend through your hips and lower back to return to the straight starting line — pause 1 second squeezing glutes without violently overarching past straight.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Finish at a neutral straight ear–hip–heel line — avoid extreme backward arching.' },
        { category: 'Stance', cue: 'Feet hip-width and firmly anchored against the plate with heels hooked under pads.' },
        { category: 'Bracing', cue: 'Abs gently braced so the movement hinges cleanly rather than snapping at the waist.' },
        { category: 'Breathing', cue: 'Inhale descending smoothly; exhale driving back up to straight alignment.' },
        { category: 'ROM', cue: 'Controlled full stretch down; stop right at neutral straight alignment at top.' },
      ],
      commonMistakes: [
        {
          mistake: 'Hyperextending violently backward past straight at the top',
          whyItMatters: 'Compresses lumbar spinal joints unnecessarily.',
          fix: 'Stop lifting as soon as ears, hips, and ankles form a crisp straight line.',
        },
        {
          mistake: 'Setting the thigh pad too high across the stomach',
          whyItMatters: 'Blocks hip hinging and forces all bending into the lower back.',
          fix: 'Lower the pad one or two notches until your hip crease clears the top edge.',
        },
        {
          mistake: 'Using momentum to bounce up and down',
          whyItMatters: 'Reduces controlled muscular time under tension.',
          fix: 'Follow a strict 3s lower, 1s pause, 1s lift, 1s squeeze tempo.',
        },
      ],
      safetyNotes: [
        'Start strictly with bodyweight for several sessions before holding a light weight plate against your chest.',
        'Keep hands lightly crossed over chest (skip pulling behind your head/neck).',
      ],
      easierVariant: 'Partial-range Bodyweight 45° Extension or Floor Bird-Dog',
      harderVariant: 'Weighted Plate-Hug 45° Back Extension or Single-Leg Back Extension',
    },
    relatedSlugs: ['bird-dog', 'dumbbell-romanian-deadlift', 'glute-bridge'],
    sources: [
      {
        title: 'ExRx.net — Hyperextension (45-Degree / Roman Chair)',
        url: 'https://exrx.net/WeightExercises/ErectorSpinae/WtHyperextension',
      },
      {
        title: 'ACE Fitness Exercise Library — Back Extension',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/13/back-extension/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
];
