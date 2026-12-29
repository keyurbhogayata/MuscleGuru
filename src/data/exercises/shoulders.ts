import type { Exercise } from '../../types/exercise';

export const SHOULDERS_EXERCISES: Exercise[] = [
  {
    slug: 'dumbbell-overhead-press',
    name: 'Dumbbell Overhead Press',
    altNames: ['Dumbbell Shoulder Press', 'Standing DB Overhead Press'],
    category: 'strength',
    primaryMuscle: 'anterior-deltoid',
    bodyViews: ['front', 'back'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'push',
    grip: 'Overhand/angled ~30° forward (scapular plane)',
    starterPrescription: '3 × 8–12 reps',
    tempo: { eccentric: 2, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Inhale lowering dumbbells to ear level; exhale pressing tall overhead.',
    activations: [
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid', role: 'primary', percentEstimate: 42 },
      { muscleId: 'lateral-deltoid', label: 'Side Deltoid', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'triceps', label: 'Triceps', role: 'secondary', percentEstimate: 24 },
      { muscleId: 'abs', label: 'Abs (Vertical Brace)', role: 'stabilizer', percentEstimate: 18 },
    ],
    vectorFrames: [
      {
        id: 'ohp-1',
        phaseLabel: '1. Rack Start',
        cueCaption: 'Dumbbells beside ears, forearms vertical, elbows angled ~30° forward, ribs stacked down.',
        svgComponentKey: 'ohp-setup',
      },
      {
        id: 'ohp-2',
        phaseLabel: '2. Mid-Press',
        cueCaption: 'Press straight upward smoothly while keeping glutes and core braced — avoid arching back.',
        svgComponentKey: 'ohp-mid',
      },
      {
        id: 'ohp-3',
        phaseLabel: '3. Lockout',
        cueCaption: 'Arms straight overhead stacked beside ears; dumbbells close without clanking violently.',
        svgComponentKey: 'ohp-lockout',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-overhead-press.webp',
      alt: 'Medical-textbook style anatomical illustration of a standing dumbbell overhead press mid-movement highlighting primary deltoids in red, secondary triceps and upper traps in orange, and stabilizing core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 standing view • mid-press',
    },
    formGuide: {
      summary:
        'A free-weight vertical pressing staple that builds front and side shoulder strength, tricep lockout power, and full standing core stability.',
      steps: [
        {
          title: 'Stand tall and rack at ear height',
          instruction:
            'Stand with feet hip-to-shoulder width apart and knees softly unlocked. Bring the dumbbells to shoulder/ear level with wrists neutral and forearms stacked vertically beneath each handle.',
        },
        {
          title: 'Set the ~30° scapular plane',
          instruction:
            'Angle your elbows slightly forward (~25–30° ahead of your torso rather than pinned straight sideways). Tuck your ribs lightly down over your pelvis and squeeze your glutes so your lower back stays neutral.',
        },
        {
          title: 'Press overhead along a vertical line',
          instruction:
            'Exhale and drive both dumbbells smoothly upward until arms reach full extension directly overhead with biceps close to your ears — avoid shrugging or pushing the head forward aggressively.',
        },
        {
          title: 'Lower with control back to start',
          instruction:
            'Inhale and lower steadily over 2 seconds until the dumbbells return to roughly chin/ear level, maintaining vertical forearms before pressing the next rep.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Forearms stay vertical beneath dumbbells from bottom to top.' },
        { category: 'Stance', cue: 'Feet hip-width apart with balanced flat-foot weight distribution.' },
        { category: 'Bracing', cue: 'Ribs stay tucked over hips and glutes braced so the lower back never hyperextends.' },
        { category: 'Breathing', cue: 'Exhale pressing upward; inhale steadily lowering to ear level.' },
        { category: 'ROM', cue: 'Lower to chin/ear height and finish stacked straight overhead.' },
      ],
      commonMistakes: [
        {
          mistake: 'Arching the lower back to turn it into an incline press',
          whyItMatters: 'Loads the lumbar spine instead of the shoulders and signals too-heavy weight.',
          fix: 'Lighten the dumbbells, squeeze glutes, and keep ribs pulled down toward your belt.',
        },
        {
          mistake: 'Flaring elbows straight out at 90°',
          whyItMatters: 'Narrows shoulder-joint space and causes front-shoulder pinching for many lifters.',
          fix: 'Angle elbows ~30° forward into the more natural scapular plane.',
        },
        {
          mistake: 'Using leg bounce on strict presses',
          whyItMatters: 'Turns the strict overhead press into a push-press using momentum.',
          fix: 'Keep legs quiet and pause 1 second at ear level between reps.',
        },
      ],
      safetyNotes: [
        'If overhead mobility feels limited, perform seated with a slight high-incline bench support (~75–80°).',
        'Stop immediately if sharp front-shoulder pinching appears; test neutral palms facing each other.',
      ],
      easierVariant: 'Seated Dumbbell Overhead Press with backrest support',
      harderVariant: 'Alternating Single-Arm Overhead Press (higher anti-tilt core demand)',
    },
    relatedSlugs: ['dumbbell-lateral-raise', 'barbell-bench-press', 'push-up'],
    sources: [
      {
        title: 'WeightTraining.Guide — Dumbbell Overhead Press Instructions',
        url: 'https://weighttraining.guide/exercises/dumbbell-overhead-press/',
      },
      {
        title: 'ExRx.net — Anterior Deltoid / Shoulder Press Directory',
        url: 'https://exrx.net/Lists/ExList/ShoulderWt',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'dumbbell-lateral-raise',
    name: 'Dumbbell Lateral Raise',
    altNames: ['Side Lateral Raise', 'Dumbbell Side Raise'],
    category: 'strength',
    primaryMuscle: 'lateral-deltoid',
    bodyViews: ['front', 'back'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'push',
    grip: 'Neutral, light thumb-level grip',
    starterPrescription: '3 × 12–15 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale raising smoothly to shoulder height; inhale controlling back down.',
    activations: [
      { muscleId: 'lateral-deltoid', label: 'Side Deltoid', role: 'primary', percentEstimate: 75 },
      { muscleId: 'traps', label: 'Upper Traps (Assist)', role: 'secondary', percentEstimate: 15 },
      { muscleId: 'wrist-extensors', label: 'Wrist Extensors (Stabilize)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'latraise-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Tall stance, slight soft elbow bend (~15°), dumbbells resting slightly forward of hips.',
        svgComponentKey: 'latraise-setup',
      },
      {
        id: 'latraise-2',
        phaseLabel: '2. Raise to 90°',
        cueCaption: 'Sweep arms out & slightly forward (~20–30°) to shoulder height; thumbs stay level.',
        svgComponentKey: 'latraise-top',
      },
      {
        id: 'latraise-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower steadily over 3 seconds with zero hip swinging or shoulder shrugging.',
        svgComponentKey: 'latraise-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-lateral-raise.webp',
      alt: 'Medical-textbook style anatomical illustration of the dumbbell lateral raise showing primary lateral deltoids in red, secondary upper traps in orange, and stabilizing forearms in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 standing view • top hold',
    },
    formGuide: {
      summary:
        'A targeted isolation movement building the lateral (side) deltoids safely by raising light dumbbells out in a slightly forward scapular-plane arc.',
      steps: [
        {
          title: 'Set a quiet, upright base',
          instruction:
            'Stand with feet hip-width apart holding light dumbbells beside or slightly in front of your thighs. Maintain a tall chest, soft ~15° bend in your elbows, and lightly braced abs.',
        },
        {
          title: 'Sweep outward in the scapular plane',
          instruction:
            'Exhale and raise both arms out to the sides and roughly 20–30° forward of your torso (you should see both dumbbells slightly in your peripheral vision). Imagine pushing the walls away rather than shrugging upward.',
        },
        {
          title: 'Pause level with your shoulders',
          instruction:
            'Stop when your upper arms reach parallel with the floor (shoulder height) with palms facing down and thumbs roughly level — avoid tilting pinkies higher than thumbs.',
        },
        {
          title: 'Lower slowly without resting momentum',
          instruction:
            'Inhale and lower under strict control over 3 seconds, stopping smoothly before clanking the weights together at the bottom so tension stays on the side delts.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Keep ears away from shoulders — lead with elbows/wrists, never upper traps.' },
        { category: 'Grip', cue: 'Palms down, thumbs level (skip the outdated "pour the pitcher" pinky-up twist).' },
        { category: 'Bracing', cue: 'Torso stays completely still with zero backward hip heave.' },
        { category: 'Breathing', cue: 'Exhale gently lifting outward; inhale smoothly during the 3-second descent.' },
        { category: 'ROM', cue: 'Rise just to shoulder height (~90° abduction); slow full control down.' },
      ],
      commonMistakes: [
        {
          mistake: 'Picking weights too heavy and swinging the hips',
          whyItMatters: 'Momentum and upper traps take over the entire lift.',
          fix: 'Drop down to light dumbbells you can pause cleanly for 1 full second at shoulder height.',
        },
        {
          mistake: 'Tilting thumbs down sharply ("pouring a pitcher")',
          whyItMatters: 'Internally rotates the shoulder at 90° and raises impingement risk.',
          fix: 'Keep thumbs level or even slightly rotated upward inside the scapular plane.',
        },
        {
          mistake: 'Shrugging up toward the ears before lifting',
          whyItMatters: 'Over-recruits upper traps and robs the lateral delt.',
          fix: 'Keep shoulder blades down and push the dumbbells out wide toward the side walls.',
        },
      ],
      safetyNotes: [
        'Small weight jumps matter enormously on isolation shoulder raises — prioritize strict tempo over ego weight.',
        'Stop before shoulder height if pinching discomfort appears above 75–80°.',
      ],
      easierVariant: 'Seated Lateral Raise or lighter resistance-band lateral raise',
      harderVariant: '1.5-rep Lateral Raise or 2-second peak isometric hold',
    },
    relatedSlugs: ['dumbbell-overhead-press', 'lat-pulldown', 'push-up'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Lateral Raise',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/26/lateral-raise/',
      },
      {
        title: 'ExRx.net — Deltoid Lateral Exercise Directory',
        url: 'https://exrx.net/Lists/ExList/ShoulderWt#Anchor-Lateral',
      },
    ],
    reviewedAt: '2026-12-24',
  },
];
