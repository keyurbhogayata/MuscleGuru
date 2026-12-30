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
  {
    slug: 'dumbbell-shrug',
    name: 'Dumbbell Shrug',
    altNames: ['Standing Dumbbell Shrug', 'Trap Shrug'],
    category: 'strength',
    primaryMuscle: 'upper-traps',
    bodyViews: ['front', 'back'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Neutral (palms facing thighs), arms straight',
    starterPrescription: '3 × 10–15 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 2 },
    breathing: 'Exhale elevating shoulders straight up; inhale lowering into a full bottom stretch.',
    activations: [
      { muscleId: 'upper-traps', label: 'Upper Traps', role: 'primary', percentEstimate: 68 },
      { muscleId: 'mid-traps', label: 'Mid Traps', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors (Grip)', role: 'stabilizer', percentEstimate: 10 },
      { muscleId: 'brachioradialis', label: 'Brachioradialis (Hold)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'shrug-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Tall stance, eyes forward, dumbbells hanging straight at sides with full bottom trap stretch.',
        svgComponentKey: 'shrug-setup',
      },
      {
        id: 'shrug-2',
        phaseLabel: '2. Straight Elevation',
        cueCaption: 'Shrug shoulders strictly straight up toward ears and hold 1–2s — never roll in circles.',
        svgComponentKey: 'shrug-top',
      },
      {
        id: 'shrug-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower steadily over 3 seconds back to a relaxed bottom stretch without bouncing.',
        svgComponentKey: 'shrug-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-shrug.webp',
      alt: 'Medical-textbook style anatomical illustration of standing dumbbell shrugs highlighting primary upper trapezius in red, secondary mid traps in orange, and stabilizing forearm flexors in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 standing view • peak elevation',
    },
    formGuide: {
      summary:
        'A straightforward vertical scapular-elevation lift isolating the upper trapezius with free dumbbells hanging cleanly along the body line.',
      steps: [
        {
          title: 'Stand tall with dumbbells at sides',
          instruction:
            'Hold a dumbbell in each hand using a neutral grip (palms facing your thighs). Stand feet hip-to-shoulder width apart with knees softly unlocked, chest tall, and gaze straight ahead.',
        },
        {
          title: 'Keep arms completely straight',
          instruction:
            'Treat your arms as passive hooks hanging beneath your shoulders. Let the dumbbells pull your shoulder blades gently downward into a quiet bottom stretch before initiating the lift.',
        },
        {
          title: 'Elevate straight up toward ears',
          instruction:
            'Exhale and draw both shoulders directly upward along a vertical line toward your ears (avoid rolling them forward or backward). Pause cleanly at peak elevation for 1–2 seconds.',
        },
        {
          title: 'Lower slowly under tension',
          instruction:
            'Inhale and lower the shoulders back down steadily over 3 seconds until fully stretched at the bottom, avoiding any hip heave or bounce into the next repetition.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Head stays tall and neutral looking forward — avoid jutting the chin forward.' },
        { category: 'Grip', cue: 'Neutral grip centered on handles; wrists remain straight without curling.' },
        { category: 'Stance', cue: 'Feet flat hip-width apart with glutes and abs lightly braced.' },
        { category: 'Breathing', cue: 'Exhale rising cleanly; inhale during the controlled 3-second descent.' },
        { category: 'ROM', cue: 'Purely vertical up-and-down path with a 1–2s top hold and full bottom stretch.' },
      ],
      commonMistakes: [
        {
          mistake: 'Rolling shoulders in large forward/backward circles',
          whyItMatters: 'Adds grinding shear to the shoulder joint without extra useful trap tension.',
          fix: 'Move strictly straight up toward the ears and straight back down.',
        },
        {
          mistake: 'Bending the elbows to yank heavy weights',
          whyItMatters: 'Shifts work onto the biceps/forearms and shortens upper-trap travel.',
          fix: 'Drop the weight slightly and keep elbows softly locked straight.',
        },
        {
          mistake: 'Using knee bounce and rapid short reps',
          whyItMatters: 'Momentum replaces slow eccentric trap loading.',
          fix: 'Pause 1 full second dead-still at the bottom and 2 seconds at the top.',
        },
      ],
      safetyNotes: [
        'Use lifting straps only if your grip tires significantly earlier than your upper traps on heavier sets.',
        'Avoid craning your neck downward to touch shoulders — lift the shoulders up, keep the head still.',
      ],
      easierVariant: 'Lighter Dumbbell Shrug with 2-second top holds',
      harderVariant: '3-Second Top-Pause or Slightly Leaned-Forward Dumbbell Shrug',
    },
    relatedSlugs: ['cable-face-pull', 'one-arm-dumbbell-row', 'dead-hang'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Standing Shrug',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/75/standing-shrug/',
      },
      {
        title: 'WeightTraining.Guide — Dumbbell Shrug Instructions',
        url: 'https://weighttraining.guide/exercises/dumbbell-shrug/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'cable-face-pull',
    name: 'Cable Face Pull',
    altNames: ['Rope Face Pull', 'Cable High Pull with Rope'],
    category: 'strength',
    primaryMuscle: 'mid-traps',
    bodyViews: ['back'],
    equipment: 'cable',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Neutral/thumbs-back grip on rope attachment',
    starterPrescription: '3 × 12–20 reps',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale pulling the rope apart toward forehead; inhale controlling straight back out.',
    activations: [
      { muscleId: 'mid-traps', label: 'Mid Traps', role: 'primary', percentEstimate: 38 },
      { muscleId: 'posterior-deltoid', label: 'Rear Deltoid', role: 'secondary', percentEstimate: 28 },
      { muscleId: 'infraspinatus', label: 'Infraspinatus (External Rotator)', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'rhomboids-mid-back', label: 'Rhomboids & Mid Back', role: 'secondary', percentEstimate: 10 },
      { muscleId: 'lower-traps', label: 'Lower Traps (Stabilize)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'facepull-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Rope pulley at eye height, staggered stance, arms extended straight forward holding tension.',
        svgComponentKey: 'facepull-setup',
      },
      {
        id: 'facepull-2',
        phaseLabel: '2. Pull & Rotate',
        cueCaption: 'Pull rope apart toward forehead with high elbows and thumbs rotating back beside ears.',
        svgComponentKey: 'facepull-pull',
      },
      {
        id: 'facepull-3',
        phaseLabel: '3. Control Return',
        cueCaption: 'Hold squeeze 1s, then extend arms smoothly over 3s without swinging the torso forward.',
        svgComponentKey: 'facepull-return',
      },
    ],
    anatomyImage: {
      src: '/illustrations/cable-face-pull.webp',
      alt: 'Medical-textbook style anatomical illustration of the cable rope face pull showing primary mid traps in red, secondary rear deltoids, infraspinatus, and rhomboids in orange, and stabilizing lower traps in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 standing view • peak external rotation',
    },
    formGuide: {
      summary:
        'A shoulder-health and postural pulling staple using a cable rope at eye height to train mid-traps, rear deltoids, and external rotators simultaneously.',
      steps: [
        {
          title: 'Set rope pulley near eye level',
          instruction:
            'Attach a double-ended rope to a cable pulley roughly aligned with your eyes or upper chest. Grasp the ends with thumbs pointing back toward yourself (or neutral overhand) and step back until the cable pulls taut.',
        },
        {
          title: 'Anchor an upright staggered stance',
          instruction:
            'Place one foot slightly ahead of the other with knees softly unlocked and ribs stacked down over hips. Avoid leaning way backward to counterbalance heavy weight.',
        },
        {
          title: 'Pull apart toward forehead with high elbows',
          instruction:
            'Exhale and draw the rope directly toward your forehead or eyes while spreading both handles apart. Lead smoothly with your elbows near shoulder height and rotate your forearms backward so thumbs finish behind your ears.',
        },
        {
          title: 'Pause & extend cleanly',
          instruction:
            'Squeeze between your shoulder blades for 1 full second without jutting your chin forward. Inhale and return the rope steadily over 3 seconds until arms straighten again with continuous cable tension.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Head stays neutral — bring the rope to your face, never your chin forward to the rope.' },
        { category: 'Grip', cue: 'Thumbs oriented back/neutral so external rotation feels natural at the finish.' },
        { category: 'Stance', cue: 'Split stance resists forward pull without leaning way back.' },
        { category: 'Bracing', cue: 'Ribcage stays quiet and down — avoid arching the lower back on peak pull.' },
        { category: 'ROM', cue: 'Full straight-arm reach forward; hands finish beside ears in a double-biceps pose.' },
      ],
      commonMistakes: [
        {
          mistake: 'Loading too heavy and rocking backward',
          whyItMatters: 'Recruits lower back and bodyweight instead of mid traps and rotator cuff.',
          fix: 'Select a light pin weight you can pause cleanly for 1 full second beside your ears.',
        },
        {
          mistake: 'Dropping elbows below ribs',
          whyItMatters: 'Turns the face pull into a low row and skips shoulder external rotation.',
          fix: 'Keep upper arms near parallel with the floor and pull thumbs back.',
        },
        {
          mistake: 'Poking the head forward to meet the rope',
          whyItMatters: 'Reinforces forward-head posture and strains the neck.',
          fix: 'Keep ears stacked directly over shoulders throughout the entire pull.',
        },
      ],
      safetyNotes: [
        'Use light weight and higher controlled reps (12–20) — face pulls reward precision over ego load.',
        'If wrists feel awkward twisting inward, try using two individual cable D-handles or a longer double rope.',
      ],
      easierVariant: 'Light Resistance-Band Face Pull at eye height',
      harderVariant: 'Tall-Kneeling Cable Face Pull (removes leg brace, increases core demand)',
    },
    relatedSlugs: ['dumbbell-rear-delt-fly', 'prone-y-raise', 'one-arm-dumbbell-row'],
    sources: [
      {
        title: 'WeightTraining.Guide — Cable Face Pull Guide',
        url: 'https://weighttraining.guide/exercises/cable-face-pull/',
      },
      {
        title: 'Healthline — 6 of the Best Rear Delt Exercises (Cable High Pull with Ropes)',
        url: 'https://www.healthline.com/health/fitness-exercise/rear-delt-exercises',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'prone-y-raise',
    name: 'Prone Y-Raise',
    altNames: ['Floor Y-Raise', 'Prone Scapular Y', 'I-Y-T Y-Raise'],
    category: 'strength',
    primaryMuscle: 'lower-traps',
    bodyViews: ['back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'No weight, thumbs pointed up toward ceiling',
    starterPrescription: '3 × 10–12 slow holds',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 2, topPause: 2 },
    breathing: 'Exhale gently lifting arms into the Y; inhale lowering smoothly to the mat.',
    activations: [
      { muscleId: 'lower-traps', label: 'Lower Traps', role: 'primary', percentEstimate: 48 },
      { muscleId: 'mid-traps', label: 'Mid Traps', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'posterior-deltoid', label: 'Rear Deltoid', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'infraspinatus', label: 'Infraspinatus (Stabilize)', role: 'stabilizer', percentEstimate: 10 },
      { muscleId: 'lower-back', label: 'Lower Back (Erectors)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'yraise-1',
        phaseLabel: '1. Setup (Top-Down)',
        cueCaption: 'Lie face down, forehead neutral on towel, arms extended at ~45° overhead forming a Y, thumbs up.',
        svgComponentKey: 'yraise-setup',
      },
      {
        id: 'yraise-2',
        phaseLabel: '2. Lift & Hold',
        cueCaption: 'Slide shoulder blades down & back, lift arms off mat with thumbs up; hold 2s quietly.',
        svgComponentKey: 'yraise-lift',
      },
      {
        id: 'yraise-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower steadily over 3s to floor without arching the lower back or shrugging neck.',
        svgComponentKey: 'yraise-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/prone-y-raise.webp',
      alt: 'Medical-textbook style anatomical illustration of the prone Y-raise highlighting primary lower trapezius in red, secondary mid traps and rear deltoid in orange, and stabilizing infraspinatus and erectors in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Elevated rear top-down view • 2s lift hold',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A precise, zero-equipment floor drill isolating the ascending (lower) trapezius fibers to improve overhead scapular mechanics and desk-posture balance.',
      steps: [
        {
          title: 'Lie face down in a neutral line',
          instruction:
            'Lie prone on a mat with legs straight and forehead resting gently on a folded towel (or hovering 1 inch above the mat) so your neck stays long and aligned with your spine.',
        },
        {
          title: 'Set the ~45° Y-angle with thumbs up',
          instruction:
            'Extend both arms overhead at roughly 45° from your torso midline so your body forms a clear "Y" shape. Rotate hands so thumbs point straight upward toward the ceiling.',
        },
        {
          title: 'Depress blades & lift arms softly',
          instruction:
            'Gently brace your abs and squeeze glutes lightly to keep your pelvis anchored. Exhale, draw shoulder blades down away from your ears, and lift straight arms a few inches off the floor strictly from the upper back.',
        },
        {
          title: 'Hold 2 seconds & lower quietly',
          instruction:
            'Hold cleanly at peak height for 2 seconds feeling the lower-mid back work — never heave your chest upward. Inhale and lower over 3 seconds back to the mat.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Arms hold a true 45° Y angle (not straight overhead "I" or wide "T").' },
        { category: 'Grip', cue: 'Thumbs point toward the ceiling to promote healthy external shoulder rotation.' },
        { category: 'Bracing', cue: 'Core gently braced against the floor so the lower back never hyperextends.' },
        { category: 'Breathing', cue: 'Exhale calmly lifting off the floor; breathe steady during the 2-second hold.' },
        { category: 'ROM', cue: 'Even 2–6 inches of clean scapular lift is plenty — quality beats height.' },
      ],
      commonMistakes: [
        {
          mistake: 'Shrugging shoulders up toward the ears',
          whyItMatters: 'Lets overactive upper traps hijack the lower-trap activation drill.',
          fix: 'Cue sliding shoulder blades down toward your back pockets before lifting hands.',
        },
        {
          mistake: 'Arching the lower back to heave arms higher',
          whyItMatters: 'Turns the Y-raise into a lumbar extension instead of scapular isolation.',
          fix: 'Keep ribs pressed gently into the mat and prioritize a 2s squeeze at low height.',
        },
        {
          mistake: 'Drifting hands wide into a T shape',
          whyItMatters: 'Shifts primary load away from the ascending lower-trap fibers.',
          fix: 'Keep arms angled diagonally forward at ~10 o’clock and 2 o’clock.',
        },
      ],
      safetyNotes: [
        'Start strictly with bodyweight — even 2–3 lb plates or dumbbells can quickly overload upper traps.',
        'Stop immediately if sharp top-of-shoulder pinching appears; narrow the Y, slightly bend elbows, and lower lift height.',
      ],
      easierVariant: 'Single-Arm Prone Y-Raise or Forehead-Supported Isometric Hover',
      harderVariant: 'Incline-Bench Prone Y-Raise holding 1–3 lb light plates',
    },
    relatedSlugs: ['cable-face-pull', 'scapular-push-up', 'bird-dog'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Prone Scapular Stabilization Series (I-Y-T-W-O)',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/249/prone-scapular-shoulder-stabilization-series-i-y-t-w-o-formation/',
      },
      {
        title: 'Ekstrom et al. (PubMed) — Surface Electromyographic Analysis of Exercises for the Trapezius and Serratus Anterior Muscles',
        url: 'https://pubmed.ncbi.nlm.nih.gov/12774999/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'bodyweight-pull-up',
    name: 'Pull-Up',
    altNames: ['Strict Overhand Pull-Up', 'Bodyweight Pull-Up', 'Pronated Pull-Up'],
    category: 'strength',
    primaryMuscle: 'lats',
    bodyViews: ['back'],
    equipment: 'bodyweight',
    difficulty: 'intermediate',
    mechanic: 'compound',
    force: 'pull',
    grip: 'Overhand (pronated), slightly wider than shoulder-width, thumbs wrapped',
    starterPrescription: '3 × 5–8 strict reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale pulling elbows down toward ribs; inhale lowering cleanly to full hang.',
    activations: [
      { muscleId: 'lats', label: 'Lats', role: 'primary', percentEstimate: 40 },
      { muscleId: 'teres-major', label: 'Teres Major', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'lower-traps', label: 'Lower Traps (Scapular Depression)', role: 'stabilizer', percentEstimate: 10 },
      { muscleId: 'infraspinatus', label: 'Infraspinatus (Shoulder Stability)', role: 'stabilizer', percentEstimate: 8 },
      { muscleId: 'brachioradialis', label: 'Brachioradialis (Pronated Pull)', role: 'secondary', percentEstimate: 8 },
      { muscleId: 'biceps-long-head', label: 'Biceps (Long Head)', role: 'secondary', percentEstimate: 5 },
      { muscleId: 'biceps-short-head', label: 'Biceps (Short Head)', role: 'secondary', percentEstimate: 5 },
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors (Grip)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'pullup-1',
        phaseLabel: '1. Active Hang',
        cueCaption: 'Full straight-arm hang overhand, thumbs wrapped, shoulder blades gently packed down.',
        svgComponentKey: 'pullup-hang',
      },
      {
        id: 'pullup-2',
        phaseLabel: '2. Chin Over Bar',
        cueCaption: 'Drive elbows straight down toward your ribs until chin clears bar; hold 1s cleanly.',
        svgComponentKey: 'pullup-top',
      },
      {
        id: 'pullup-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower steadily over 3 seconds back to full hang without swinging or dropping.',
        svgComponentKey: 'pullup-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/bodyweight-pull-up.webp',
      alt: 'Medical-textbook style anatomical illustration of a strict overhand pull-up from rear view highlighting primary lats in red, secondary teres major, brachioradialis, and biceps in orange, and stabilizing lower traps, infraspinatus, and wrist flexors in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 vertical view • peak pull above bar',
    },
    formGuide: {
      summary:
        'The benchmark closed-chain vertical pull developing lat width, upper-back control, biceps strength, and grip endurance using only bodyweight and an overhead bar.',
      steps: [
        {
          title: 'Set grip & settle into a full hang',
          instruction:
            'Step up to a sturdy pull-up bar (avoid jumping awkwardly) and take an overhand grip slightly wider than shoulder-width with thumbs wrapped fully around the bar. Hang with arms straight and legs quiet beneath your hips.',
        },
        {
          title: 'Pack shoulder blades & brace trunk',
          instruction:
            'Before bending your elbows, draw your shoulder blades gently down away from your ears (active scapular depression) and lightly squeeze your abs and glutes so your lower back stays neutral without swinging.',
        },
        {
          title: 'Drive elbows down to clear the bar',
          instruction:
            'Exhale and pull your upper chest toward the bar by driving both elbows straight down toward your side ribs. Continue until your chin clears the bar without jutting your neck upward, then pause 1 second.',
        },
        {
          title: 'Lower steadily to full extension',
          instruction:
            'Inhale and lower smoothly over 3 seconds all the way down until elbows fully straighten again into a controlled hang before initiating the next repetition.',
        },
      ],
      properFormChecklist: [
        { category: 'Grip', cue: 'Overhand ~1.2–1.4× shoulder width with full wrapped thumbs and neutral wrists.' },
        { category: 'Alignment', cue: 'Chest lifts slightly toward the bar while chin stays neutral — never crane your neck over.' },
        { category: 'Bracing', cue: 'Abs and glutes gently contracted so legs stay calm without kipping or kicking.' },
        { category: 'Breathing', cue: 'Exhale smoothly through the pull up; inhale steadily during the 3-second descent.' },
        { category: 'ROM', cue: 'Straight-arm dead/active hang at bottom; chin cleanly above bar height at top.' },
      ],
      commonMistakes: [
        {
          mistake: 'Cutting repetitions short (half reps)',
          whyItMatters: 'Skips the stretched lat position at the bottom and weakens scapular control.',
          fix: 'Straighten elbows completely and pause 1 beat at the bottom of every strict rep.',
        },
        {
          mistake: 'Swinging legs or kipping upward',
          whyItMatters: 'Uses hip momentum instead of strict back and arm pulling force.',
          fix: 'Keep legs slightly in front in a quiet hollow position and use band assistance if needed.',
        },
        {
          mistake: 'Shrugging shoulders into the ears at the top',
          whyItMatters: 'Shifts load onto upper traps and reduces lat recruitment.',
          fix: 'Cue dragging elbows down toward your back pockets and keeping the neck long.',
        },
      ],
      safetyNotes: [
        'Use a sturdy box or step to reach high bars cleanly and avoid harsh drops on cold shoulders.',
        'If shoulder discomfort appears on wide overhand grips, narrow slightly or progress with neutral-grip pull-ups or lat pulldowns first.',
      ],
      easierVariant: 'Band-Assisted Pull-Up, Machine Assisted Pull-Up, or 5-second Negative Lower from a box',
      harderVariant: 'Weighted Pull-Up (dip belt) or Chest-to-Bar Pull-Up with 2-second top pause',
    },
    relatedSlugs: ['lat-pulldown', 'dead-hang', 'one-arm-dumbbell-row'],
    sources: [
      {
        title: 'WeightTraining.Guide — Pull-Up Exercise Instructions',
        url: 'https://weighttraining.guide/exercises/pull-up/',
      },
      {
        title: 'Youdas et al. (PubMed) — Surface EMG Activation Patterns During a Pull-Up, Chin-Up, or Rotational Exercise',
        url: 'https://pubmed.ncbi.nlm.nih.gov/21068680/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'cable-external-rotation',
    name: 'Cable External Rotation',
    altNames: ['Standing Cable External Shoulder Rotation', 'Rotator Cuff External Rotation'],
    category: 'strength',
    primaryMuscle: 'infraspinatus',
    bodyViews: ['back'],
    equipment: 'cable',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Neutral single D-handle grip, thumb up',
    starterPrescription: '3 × 12–15 reps / side',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale rotating forearm smoothly outward; inhale returning across torso under control.',
    activations: [
      { muscleId: 'infraspinatus', label: 'Infraspinatus (External Rotator)', role: 'primary', percentEstimate: 56 },
      { muscleId: 'posterior-deltoid', label: 'Rear Deltoid', role: 'secondary', percentEstimate: 22 },
      { muscleId: 'mid-traps', label: 'Mid Traps (Scapular Set)', role: 'stabilizer', percentEstimate: 12 },
      { muscleId: 'lower-traps', label: 'Lower Traps (Depression)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'extrot-1',
        phaseLabel: '1. Setup (Top-Down)',
        cueCaption: 'Elbow-height pulley on opposite side; working elbow pinned to ribs over a rolled towel at 90°.',
        svgComponentKey: 'extrot-setup',
      },
      {
        id: 'extrot-2',
        phaseLabel: '2. Rotate Out',
        cueCaption: 'Pivot forearm strictly outward ~45–60° without drifting elbow away or twisting torso.',
        svgComponentKey: 'extrot-open',
      },
      {
        id: 'extrot-3',
        phaseLabel: '3. Slow Return',
        cueCaption: 'Hold 1s cleanly, then resist the cable back across stomach over 3 steady seconds.',
        svgComponentKey: 'extrot-return',
      },
    ],
    anatomyImage: {
      src: '/illustrations/cable-external-rotation.webp',
      alt: 'Medical-textbook style anatomical illustration of standing cable external rotation from rear view highlighting primary infraspinatus rotator cuff in red, secondary posterior deltoid in orange, and stabilizing mid and lower traps in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 standing view • external rotation peak',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A light, precise cable isolation drill strengthening the posterior rotator cuff (infraspinatus alongside teres minor) to balance pressing volume and stabilize the shoulder joint.',
      steps: [
        {
          title: 'Set pulley to elbow height',
          instruction:
            'Attach a single D-handle to a cable pulley roughly aligned with your bent elbow height. Stand sideways with your working arm farthest from the machine so the cable crosses horizontally in front of your midsection.',
        },
        {
          title: 'Pin the elbow with a towel cue',
          instruction:
            'Bend the working elbow strictly to 90° and tuck it lightly against your side ribs — placing a small rolled towel between elbow and ribcage gives instant feedback so your arm cannot drift outward. Pack the shoulder blade gently down and back.',
        },
        {
          title: 'Pivot forearm outward under control',
          instruction:
            'Keeping your torso completely square and upper arm acting as a fixed axle, exhale and rotate your forearm outward away from your belly across a smooth ~45–60° arc.',
        },
        {
          title: 'Pause & resist the return',
          instruction:
            'Hold the rotated end-range for 1 crisp second without leaning or twisting, then inhale and return the handle smoothly over 3 seconds back in front of your abdomen while keeping gentle cable tension. Match both sides.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Working elbow remains stacked vertically under shoulder and pinned firmly against ribs.' },
        { category: 'Grip', cue: 'Light neutral grip with straight wrist — avoid flexing or bending wrist outward.' },
        { category: 'Stance', cue: 'Feet shoulder-width sideways to stack with knees soft and hips completely square.' },
        { category: 'Bracing', cue: 'Ribs stay quiet and facing straight forward — zero torso rotation to cheat range.' },
        { category: 'ROM', cue: 'Rotate only as far outward as your shoulder stays packed and pain-free.' },
      ],
      commonMistakes: [
        {
          mistake: 'Flaring the elbow away from the ribs',
          whyItMatters: 'Lets the side/rear deltoid and upper back take over from the rotator cuff.',
          fix: 'Pin a folded hand towel between elbow and ribs and drop the weight stack pin.',
        },
        {
          mistake: 'Twisting the chest open to pull further',
          whyItMatters: 'Fakes extra rotation range while stealing tension from infraspinatus.',
          fix: 'Freeze your belt buckle and sternum facing straight ahead throughout the set.',
        },
        {
          mistake: 'Loading too heavy with jerky reps',
          whyItMatters: 'Small cuff tendons fatigue rapidly and compensate with larger shoulder muscles.',
          fix: 'Use the lightest 1–2 stack plates and aim for crisp 12–15 slow reps.',
        },
      ],
      safetyNotes: [
        'Use minimal resistance and prioritize pain-free precision — rotator cuff work should feel like steady muscular fatigue, never sharp pinching.',
        'Start every set with your non-dominant or weaker shoulder and match that rep count on the stronger side.',
      ],
      easierVariant: 'Light Resistance-Band External Rotation or Side-Lying Light Dumbbell External Rotation',
      harderVariant: 'Slow 4-second eccentric Cable External Rotation or 90/90 High-Cable External Rotation',
    },
    relatedSlugs: ['cable-face-pull', 'prone-y-raise', 'dumbbell-shrug'],
    sources: [
      {
        title: 'WeightTraining.Guide — Cable External Shoulder Rotation Guide',
        url: 'https://weighttraining.guide/exercises/cable-external-shoulder-rotation/',
      },
      {
        title: 'Reinold et al. (PubMed) — EMG Analysis of the Rotator Cuff and Deltoid During Common External Rotation Exercises',
        url: 'https://pubmed.ncbi.nlm.nih.gov/15296366/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'cat-cow',
    name: 'Cat-Cow',
    altNames: ['Cat-Camel', 'Marjaryasana-Bitilasana', 'Quadruped Spinal Wave'],
    category: 'warm-up',
    secondaryCategories: ['stretch', 'yoga'],
    timingMode: 'reps',
    primaryMuscle: 'lower-back',
    bodyViews: ['front', 'back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'isometric',
    grip: 'No equipment — palms flat on mat with fingers spread wide',
    starterPrescription: '1–2 × 8–10 slow cycles',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 3, topPause: 1 },
    breathing: 'Exhale smoothly rounding into Cat; inhale lengthening and dipping into Cow.',
    activations: [
      { muscleId: 'lower-back', label: 'Lower Back (Spinal Erectors)', role: 'primary', percentEstimate: 45 },
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Flexion)', role: 'secondary', percentEstimate: 25 },
      { muscleId: 'mid-traps', label: 'Mid Traps (Cow Retraction)', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus (Pelvic Control)', role: 'stabilizer', percentEstimate: 12 },
    ],
    vectorFrames: [
      {
        id: 'catcow-1',
        phaseLabel: '1. Tabletop Neutral',
        cueCaption: 'Wrists directly under shoulders, knees under hips, long flat spine with neutral gaze.',
        svgComponentKey: 'catcow-neutral',
      },
      {
        id: 'catcow-2',
        phaseLabel: '2. Cat (Exhale)',
        cueCaption: 'Exhale, push the mat away, tuck tailbone and chin, and arch spine smoothly upward.',
        svgComponentKey: 'catcow-cat',
      },
      {
        id: 'catcow-3',
        phaseLabel: '3. Cow (Inhale)',
        cueCaption: 'Inhale, gently drop belly toward the mat, and lift chest and tailbone without cranking neck.',
        svgComponentKey: 'catcow-cow',
      },
    ],
    anatomyImage: {
      src: '/illustrations/cat-cow.webp',
      alt: 'Medical-textbook style anatomical illustration of the cat-cow spinal mobility exercise highlighting spinal erectors in red, abdominals and mid-traps in orange, and glutes in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side view on mat • Cat spinal flexion arc',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A gentle breath-linked spinal mobility flow alternating between rounding (Cat) and arching (Cow) on all fours to warm up the back, neck, hips, and shoulder blades.',
      steps: [
        {
          title: 'Set a square tabletop base',
          instruction:
            'Start on hands and knees with wrists directly beneath shoulders, fingers spread comfortably, and knees hip-width directly beneath hips. Find a long, neutral spine with eyes aimed between your thumbs.',
        },
        {
          title: 'Exhale into Cat pose',
          instruction:
            'Initiate from your pelvis: exhale slowly as you tuck your tailbone under, gently draw your navel toward your spine, push the floor away through your palms, and round your entire back toward the ceiling while letting your head relax.',
        },
        {
          title: 'Inhale into Cow pose',
          instruction:
            'Reverse smoothly on an inhale: tip your tailbone upward, let your belly soften toward the mat, draw shoulder blades softly back, and lift your sternum forward with a long, comfortable neck (avoid aggressively craning straight up).',
        },
        {
          title: 'Flow calmly one breath per phase',
          instruction:
            'Move slowly through 8–10 continuous cycles, prioritizing smooth motion across your whole spine rather than forcing deep end-range arches.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Stack shoulders over wrists and hips over knees in tabletop before moving.' },
        { category: 'Breathing', cue: 'Match one unhurried exhale to Cat and one smooth inhale to Cow.' },
        { category: 'Bracing', cue: 'Keep motion gentle and actively controlled — never collapse passively into joints.' },
        { category: 'ROM', cue: 'Articulate through pelvis, lower back, mid-back, and neck sequentially within comfort.' },
      ],
      commonMistakes: [
        {
          mistake: 'Rushing rapid floppy reps',
          whyItMatters: 'Skips thoracic articulation and turns a gentle warm-up into mindless bouncing.',
          fix: 'Spend a calm 3 full seconds on each exhale and inhale phase.',
        },
        {
          mistake: 'Jamming the chin straight up during Cow',
          whyItMatters: 'Compresses the back of the neck without improving mid-back mobility.',
          fix: 'Lead Cow with your collarbone and gaze only slightly forward along the floor.',
        },
        {
          mistake: 'Hinging only in the lower back',
          whyItMatters: 'Over-moves a flexible lumbar area while stiff upper-back segments stay frozen.',
          fix: 'Press palms gently into the mat to spread shoulder blades wide during Cat.',
        },
      ],
      safetyNotes: [
        'Use fists or padded push-up handles if flat wrist extension feels uncomfortable.',
        'Place a folded towel or thicker mat under your knees on hard flooring, and avoid forcing deep flexion if you have acute disc sensitivity.',
      ],
      easierVariant: 'Seated Chair Cat-Cow (hands resting lightly on thighs)',
      harderVariant: 'Segmental Cat-Cow (pause and roll deliberately one vertebra at a time)',
    },
    relatedSlugs: ['childs-pose', 'bird-dog', 'downward-facing-dog'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Cat-Cow',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/15/cat-cow/',
      },
      {
        title: 'Cleveland Clinic — Cat-Cow Stretch: How To Do It and Benefits',
        url: 'https://health.clevelandclinic.org/cat-cow-stretch',
      },
      {
        title: 'Healthline — How to Do Cat-Cow Pose and Stretch the Muscles in Your Back',
        url: 'https://www.healthline.com/health/fitness-nutrition/cat-cow-how-to',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'childs-pose',
    name: "Child's Pose",
    altNames: ['Balasana', "Extended Child's Pose", 'Resting Pose'],
    category: 'yoga',
    secondaryCategories: ['stretch', 'recovery'],
    timingMode: 'hold',
    holdProfile: { holdSeconds: 45, restSeconds: 15, roundsLabel: '2 rounds' },
    primaryMuscle: 'lats',
    bodyViews: ['back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'isometric',
    grip: 'No equipment — palms resting comfortably forward on mat',
    starterPrescription: '2 × 45 sec hold',
    tempo: { eccentric: 3, bottomPause: 45, concentric: 3, topPause: 0 },
    breathing: 'Slow nasal breaths expanding gently into the lower back and side ribs.',
    activations: [
      { muscleId: 'lats', label: 'Lats (Overhead Lengthen)', role: 'primary', percentEstimate: 38 },
      { muscleId: 'lower-back', label: 'Lower Back (Gentle Decompression)', role: 'secondary', percentEstimate: 28 },
      { muscleId: 'posterior-deltoid', label: 'Rear Deltoid & Outer Shoulder', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus (Gentle Lengthen)', role: 'stabilizer', percentEstimate: 16 },
    ],
    vectorFrames: [
      {
        id: 'childpose-1',
        phaseLabel: '1. Kneeling Base',
        cueCaption: 'Kneel tall on mat with big toes touching and knees spaced comfortably for your hips.',
        svgComponentKey: 'childpose-kneel',
      },
      {
        id: 'childpose-2',
        phaseLabel: '2. Reach Long Forward',
        cueCaption: 'Sink hips heavy toward heels and walk hands forward smoothly to lengthen lats and spine.',
        svgComponentKey: 'childpose-reach',
      },
      {
        id: 'childpose-3',
        phaseLabel: '3. Rest & Expand Back',
        cueCaption: 'Rest forehead gently on mat (or block) and take slow nasal breaths expanding the back ribs.',
        svgComponentKey: 'childpose-breathe',
      },
    ],
    anatomyImage: {
      src: '/illustrations/childs-pose.webp',
      alt: "Medical-textbook style anatomical illustration of extended child's pose highlighting primary lats in red, lower back and rear shoulders in orange, and glutes in blue.",
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 side view on mat • resting hold',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A restorative kneeling forward fold that gently lengthens the lats, shoulders, lower back, and hips while encouraging calm, slow recovery breathing between intense work.',
      steps: [
        {
          title: 'Set a comfortable kneeling base',
          instruction:
            'Kneel on a mat with your big toes touching softly behind you. Choose either knees together (deeper lower-back round) or knees wider toward the mat edges (more space for hips, torso, and breathing).',
        },
        {
          title: 'Fold hips back toward heels',
          instruction:
            'Exhale and sink your hips smoothly backward toward your heels. Stop at whatever depth feels calm and pain-free — a folded blanket tucked behind the knees removes excess joint bend.',
        },
        {
          title: 'Walk hands long overhead',
          instruction:
            'Extend your arms comfortably forward across the mat with palms flat and elbows soft to invite a gentle stretch through the lats and side ribs. Rest your forehead lightly on the mat, a block, or stacked forearms.',
        },
        {
          title: 'Breathe into the back body',
          instruction:
            'Stay relaxed for 30–60 seconds, directing slow nasal inhales into your lower ribs and back while letting your jaw, neck, and shoulders melt softly on every exhale.',
        },
      ],
      properFormChecklist: [
        { category: 'Stance', cue: 'Big toes touch lightly while knees widen enough to eliminate hip pinching.' },
        { category: 'Alignment', cue: 'Forehead rests supported on the mat, a yoga block, or stacked hands.' },
        { category: 'Breathing', cue: 'Expand your lower back and side ribs 360° on each slow nasal inhale.' },
        { category: 'ROM', cue: 'Keep the pose restful and pain-free — never force hips onto heels.' },
      ],
      commonMistakes: [
        {
          mistake: 'Forcing hips down onto painful knees or ankles',
          whyItMatters: 'Turns a restorative recovery posture into joint compression.',
          fix: 'Slide a rolled blanket behind the knees or support your seat with a pillow/bolster.',
        },
        {
          mistake: 'Hanging the head floating mid-air',
          whyItMatters: 'Keeps neck muscles tense instead of allowing full down-regulation.',
          fix: 'Stack two fists or a yoga block beneath your forehead so the neck can fully relax.',
        },
        {
          mistake: 'Holding shallow chest breaths',
          whyItMatters: 'Misses the calm rib-expansion and parasympathetic recovery benefit.',
          fix: 'Slow your exhale slightly longer than your inhale (e.g., 4s in / 6s out).',
        },
      ],
      safetyNotes: [
        'Use padding beneath knees, shins, or ankles whenever deep flexion feels tender.',
        'If overhead shoulder extension feels pinched, rest arms relaxed alongside your legs with palms facing up.',
      ],
      easierVariant: "Supported Child's Pose (bolster/pillow beneath torso or forehead on stacked hands)",
      harderVariant: "Side-Walking Child's Pose (walk hands gently left/right for 20s per side to stretch one lat deeper)",
    },
    relatedSlugs: ['cat-cow', 'downward-facing-dog', 'dead-hang'],
    sources: [
      {
        title: "Cleveland Clinic — Child's Pose in Yoga: Benefits and Variations",
        url: 'https://health.clevelandclinic.org/childs-pose',
      },
      {
        title: "Yoga Journal — Child's Pose: How to Practice Balasana",
        url: 'https://www.yogajournal.com/poses/child-s-pose/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
];
