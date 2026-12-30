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
      { muscleId: 'upper-traps', label: 'Upper Traps (Assist)', role: 'secondary', percentEstimate: 15 },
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
  {
    slug: 'dumbbell-rear-delt-fly',
    name: 'Dumbbell Rear Delt Fly',
    altNames: ['Bent-Over Reverse Fly', 'Bent-Over Rear Lateral Raise'],
    category: 'strength',
    primaryMuscle: 'posterior-deltoid',
    bodyViews: ['back'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Neutral (palms facing each other)',
    starterPrescription: '3 × 12–15 reps',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale sweeping dumbbells wide outward; inhale lowering steadily back beneath shoulders.',
    activations: [
      { muscleId: 'posterior-deltoid', label: 'Rear Deltoid', role: 'primary', percentEstimate: 54 },
      { muscleId: 'mid-traps', label: 'Mid Traps', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'rhomboids-mid-back', label: 'Rhomboids & Mid Back', role: 'secondary', percentEstimate: 12 },
      { muscleId: 'infraspinatus', label: 'Infraspinatus', role: 'secondary', percentEstimate: 8 },
      { muscleId: 'lower-back', label: 'Lower Back (Hinge Brace)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'reardelt-1',
        phaseLabel: '1. Hinge Setup',
        cueCaption: 'Hip-hinge flat back ~45–60°, knees soft, dumbbells hanging beneath shoulders with soft elbows.',
        svgComponentKey: 'reardelt-setup',
      },
      {
        id: 'reardelt-2',
        phaseLabel: '2. Sweep Wide',
        cueCaption: 'Sweep both arms wide out to the sides leading with elbows until level with torso; pause 1s.',
        svgComponentKey: 'reardelt-open',
      },
      {
        id: 'reardelt-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower over 3 seconds under control without bobbing hips or swinging torso upward.',
        svgComponentKey: 'reardelt-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-rear-delt-fly.webp',
      alt: 'Medical-textbook style anatomical illustration of the bent-over dumbbell rear delt fly highlighting primary posterior deltoids in red, secondary mid traps, rhomboids, and infraspinatus in orange, and stabilizing lower back in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 bent-over view • peak horizontal abduction',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A hip-hinged single-joint horizontal abduction lift isolating the posterior (rear) deltoids to balance pressing volume and stabilize the back of the shoulder.',
      steps: [
        {
          title: 'Set a stable hip-hinge base',
          instruction:
            'Stand feet hip-to-shoulder width apart holding light dumbbells. Push your hips backward with soft knees and a flat braced spine until your torso rests roughly 45–60° forward (or closer to parallel if comfortable).',
        },
        {
          title: 'Hang arms cleanly with soft elbows',
          instruction:
            'Allow the dumbbells to hang straight beneath your shoulders with palms facing each other (neutral grip) and a fixed ~15–20° bend at the elbows. Gaze down slightly to keep your neck neutral.',
        },
        {
          title: 'Sweep wide leading with elbows',
          instruction:
            'Exhale and open both arms out to the sides in a wide arc until your upper arms reach roughly shoulder height — imagine pushing the dumbbells far out toward the walls rather than rowing them close.',
        },
        {
          title: 'Pause & lower quietly',
          instruction:
            'Pause for 1 second feeling the backs of the shoulders contract without jerking your chest upright. Inhale and lower over 3 seconds back underneath your shoulders.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Torso angle and flat neutral spine stay frozen from first rep to last.' },
        { category: 'Grip', cue: 'Neutral grip with thumbs neutral/slightly out; wrists stay straight.' },
        { category: 'Bracing', cue: 'Abs braced and glutes loaded back through midfoot to protect the lower back.' },
        { category: 'Breathing', cue: 'Exhale sweeping outward; inhale slowly on the 3-second return.' },
        { category: 'ROM', cue: 'Stop upper arms level with torso/shoulders — avoid swinging high behind the back.' },
      ],
      commonMistakes: [
        {
          mistake: 'Using too much weight and heaving the torso',
          whyItMatters: 'Lower back and traps absorb the rep instead of the small rear delts.',
          fix: 'Grab light dumbbells you can pause quietly at the top with zero hip bounce.',
        },
        {
          mistake: 'Bending elbows deeply into a bent-over row',
          whyItMatters: 'Shortens the lever and shifts work heavily onto mid-back and lats.',
          fix: 'Lock a gentle ~15–20° elbow bend and sweep the hands far out wide.',
        },
        {
          mistake: 'Rounding the lower back while hinging',
          whyItMatters: 'Loads the lumbar spine passively during the entire set.',
          fix: 'Re-hinge with chest proud — or switch to a chest-supported incline bench variation.',
        },
      ],
      safetyNotes: [
        'Use very light weights (often 5–15 lb is plenty) — rear deltoids respond best to strict tempo and higher reps.',
        'Switch to seated or chest-supported on a 30–45° incline bench if standing hinges fatigue your lower back early.',
      ],
      easierVariant: 'Chest-Supported Incline-Bench Reverse Fly or Seated Reverse Fly',
      harderVariant: '2-Second Peak Hold or 3-Second Eccentric Tempo Reverse Fly',
    },
    relatedSlugs: ['cable-face-pull', 'dumbbell-lateral-raise', 'one-arm-dumbbell-row'],
    sources: [
      {
        title: 'WeightTraining.Guide — Reverse Dumbbell Fly (Bent-Over Lateral Raise)',
        url: 'https://weighttraining.guide/exercises/bent-over-lateral-raise/',
      },
      {
        title: 'Healthline — 6 of the Best Rear Delt Exercises (Standing Bent-Over Lateral Raise)',
        url: 'https://www.healthline.com/health/fitness-exercise/rear-delt-exercises',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'band-pull-apart',
    name: 'Band Pull-Apart',
    altNames: ['Resistance Band Pull-Apart', 'Elastic Band Horizontal Abduction'],
    category: 'warm-up',
    secondaryCategories: ['strength'],
    timingMode: 'reps',
    primaryMuscle: 'posterior-deltoid',
    bodyViews: ['back'],
    equipment: 'resistance-band',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Overhand (palms down) or neutral grip on light flat band, shoulder-width start',
    starterPrescription: '2–3 × 15–20 reps',
    tempo: { eccentric: 2, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale drawing the band apart across your chest; inhale on the controlled 2-second return.',
    activations: [
      { muscleId: 'posterior-deltoid', label: 'Rear Deltoid', role: 'primary', percentEstimate: 38 },
      { muscleId: 'rhomboids-mid-back', label: 'Rhomboids & Mid Back', role: 'secondary', percentEstimate: 24 },
      { muscleId: 'mid-traps', label: 'Mid Traps', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'lower-traps', label: 'Lower Traps', role: 'stabilizer', percentEstimate: 10 },
      { muscleId: 'infraspinatus', label: 'Infraspinatus (Rotator Cuff)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'bandpull-1',
        phaseLabel: '1. Chest-Height Start',
        cueCaption: 'Arms straight in front at chest height with light band tension, shoulders down, ribs stacked.',
        svgComponentKey: 'bandpull-setup',
      },
      {
        id: 'bandpull-2',
        phaseLabel: '2. Pull Wide & Squeeze',
        cueCaption: 'Sweep hands wide until band kisses chest; hold a crisp 1-second shoulder-blade squeeze.',
        svgComponentKey: 'bandpull-pull',
      },
      {
        id: 'bandpull-3',
        phaseLabel: '3. Controlled Return',
        cueCaption: 'Return smoothly over 2 seconds keeping slight tension and zero shoulder shrugging.',
        svgComponentKey: 'bandpull-return',
      },
    ],
    anatomyImage: {
      src: '/illustrations/band-pull-apart.webp',
      alt: 'Medical-textbook style anatomical illustration of a standing band pull-apart highlighting primary rear deltoids in red, mid-traps and rhomboids in orange, and lower traps and rotator cuff in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 standing view • peak pull-apart squeeze',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A joint-friendly resistance-band primer that fires up the rear delts, mid-traps, rhomboids, and rotator cuff stabilizers before pressing or pulling workouts.',
      steps: [
        {
          title: 'Set a tall posture with slight pre-tension',
          instruction:
            'Stand hip-width apart with glutes lightly active and lower ribs stacked over your hips. Hold a light resistance band with palms down (or thumbs slightly outward) directly in front of your chest, keeping soft locked elbows and gentle starting tension.',
        },
        {
          title: 'Pull horizontally out to the sides',
          instruction:
            'Exhale and draw your hands straight apart in a wide arc until the band lightly touches your mid-chest. Think of driving the backs of your hands wide while letting your shoulder blades glide smoothly together.',
        },
        {
          title: 'Pause & squeeze without shrugging',
          instruction:
            'Hold the open "T" position for 1 crisp second while keeping your shoulders relaxed away from your ears and your ribs quiet — never arch your lower back to finish the rep.',
        },
        {
          title: 'Return under 2-second tension',
          instruction:
            'Inhale and guide your hands slowly back in front of your chest, stopping just before the band goes slack so muscular tension stays smooth from rep 1 to rep 15.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Crown tall, ribs stacked over belt buckle, and wrists neutral throughout.' },
        { category: 'Grip', cue: 'Hands start roughly shoulder-width apart with light pre-tension (slide closer for more load).' },
        { category: 'Bracing', cue: 'Freeze lower back and torso — only arms and shoulder blades move.' },
        { category: 'Breathing', cue: 'Exhale pulling wide; inhale controlling the band back forward.' },
        { category: 'ROM', cue: 'Stop when the band meets your sternum without jerking behind your midline.' },
      ],
      commonMistakes: [
        {
          mistake: 'Shrugging shoulders up toward the ears',
          whyItMatters: 'Lets upper traps dominate and leaves mid-traps and rear delts under-stimulated.',
          fix: 'Draw shoulder blades softly down and wide before starting the pull.',
        },
        {
          mistake: 'Bending elbows aggressively into a tricep press',
          whyItMatters: 'Shortens lever arm and turns the rear-delt exercise into arm extension.',
          fix: 'Freeze one consistent soft-elbow angle throughout the entire set.',
        },
        {
          mistake: 'Snapping the band back forward slack',
          whyItMatters: 'Drops constant elastic tension and skips the valuable eccentric phase.',
          fix: 'Count a steady 2-second return and keep slight tautness at the start.',
        },
      ],
      safetyNotes: [
        'Start with the lightest band available — crisp 15–20 rep burn beats heavy jerky pulling.',
        'Inspect bands periodically for small nicks or cracks before stretching near chest/face level.',
      ],
      easierVariant: 'Grip the band wider (less stretch) or use an extra-light therapy band',
      harderVariant: 'Underhand/Supinated Band Pull-Apart (greater external-rotation cuff demand) or 2-second holds',
    },
    relatedSlugs: ['cable-face-pull', 'dumbbell-rear-delt-fly', 'band-shoulder-pass-through'],
    sources: [
      {
        title: 'ACE Fitness — 10-Minute Shoulder Workout (Band Pull-Apart)',
        url: 'https://www.acefitness.org/resources/everyone/blog/5606/10-minute-shoulder-workout/',
      },
      {
        title: 'Fukunaga et al. (PubMed, PMID 35391860) — Band Pull-Apart Exercise: Effects of Movement Direction and Hand Position on Shoulder Muscle Activity (2022)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/35391860/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'band-shoulder-pass-through',
    name: 'Band Shoulder Pass-Through',
    altNames: ['Banded Shoulder Dislocates', 'Resistance Band Pass-Through', 'Overhead Band Mobility Arc'],
    category: 'stretch',
    secondaryCategories: ['warm-up'],
    timingMode: 'reps',
    primaryMuscle: 'shoulders',
    bodyViews: ['front', 'back'],
    equipment: 'resistance-band',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'isometric',
    grip: 'Wide overhand grip (hands far wider than shoulders), elbows straight',
    starterPrescription: '2 × 10–12 slow passes',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 3, topPause: 0 },
    breathing: 'Slow inhale lifting overhead; steady exhale passing behind hips and reversing calmly.',
    activations: [
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Flexion Arc)', role: 'primary', percentEstimate: 32 },
      { muscleId: 'lateral-deltoid', label: 'Side Deltoid', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'posterior-deltoid', label: 'Rear Deltoid', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'mid-lower-chest', label: 'Mid & Lower Chest (Stretch)', role: 'secondary', percentEstimate: 20 },
      { muscleId: 'lower-traps', label: 'Lower Traps (Scapular Control)', role: 'stabilizer', percentEstimate: 14 },
    ],
    vectorFrames: [
      {
        id: 'bandpass-1',
        phaseLabel: '1. Wide Front Start',
        cueCaption: 'Hold band very wide against thighs with taut tension and straight elbows; prepare to lift.',
        svgComponentKey: 'bandpass-front',
      },
      {
        id: 'bandpass-2',
        phaseLabel: '2. Overhead Arc',
        cueCaption: 'Sweep straight arms smoothly overhead while keeping lower ribs down and spine quiet.',
        svgComponentKey: 'bandpass-overhead',
      },
      {
        id: 'bandpass-3',
        phaseLabel: '3. Behind Hips & Return',
        cueCaption: 'Lower gently behind hips only within pain-free range, then reverse slowly back to front.',
        svgComponentKey: 'bandpass-back',
      },
    ],
    anatomyImage: {
      src: '/illustrations/band-shoulder-pass-through.webp',
      alt: 'Medical-textbook style anatomical illustration of a band shoulder pass-through showing deltoids in red, chest and rear shoulders in orange, and lower traps in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 standing view • overhead arc transition',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A slow active mobility drill that sweeps straight arms through a full overhead arc with a light resistance band, opening the chest and warming the shoulder girdle for upper-body training.',
      steps: [
        {
          title: 'Take an extra-wide, straight-arm grip',
          instruction:
            'Stand tall with feet hip-width apart holding a light resistance band (palms down) far wider than shoulder-width against the front of your thighs. Lock a light, comfortable straight elbow position with modest band tension.',
        },
        {
          title: 'Lift smoothly overhead',
          instruction:
            'Inhale gently and sweep both arms upward together in a wide semicircle until the band passes straight overhead. Brace your abs lightly so your ribs remain knitted down instead of flaring forward.',
        },
        {
          title: 'Ease behind hips within comfort',
          instruction:
            'Exhale and continue the straight-arm arc behind you toward your lower back or hips — stopping immediately at any spot where elbows want to bend or shoulders feel tight. Light band elasticity lets tight spots widen naturally.',
        },
        {
          title: 'Reverse slowly to start',
          instruction:
            'Pause 1 calm beat at the back, then sweep both straight arms smoothly back overhead to the front of your thighs to complete 1 full pass.',
        },
      ],
      properFormChecklist: [
        { category: 'Grip', cue: 'Start wider than you think you need — you should feel stretch, never joint pinching.' },
        { category: 'Alignment', cue: 'Both arms move symmetrically together along the same wide arc.' },
        { category: 'Bracing', cue: 'Keep glutes active and ribs stacked down so zero lower-back arch cheats range.' },
        { category: 'Breathing', cue: 'Inhale gently lifting overhead; exhale passing back slowly.' },
        { category: 'ROM', cue: 'Only narrow your grip gradually over weeks after straight-arm passes feel effortless.' },
      ],
      commonMistakes: [
        {
          mistake: 'Gripping too narrow and bending the elbows',
          whyItMatters: 'Bypasses shoulder mobility and jams the joint at the tightest overhead spot.',
          fix: 'Slide hands 4–6 inches wider until both arms stay smoothly straight the whole way.',
        },
        {
          mistake: 'Arching the lower back aggressively overhead',
          whyItMatters: 'Substitutes lumbar extension for genuine shoulder flexion.',
          fix: 'Lightly tuck ribs down and squeeze glutes before lifting the band upward.',
        },
        {
          mistake: 'Passing one arm back ahead of the other ("snaking")',
          whyItMatters: 'Hides side-to-side tightness and twists unevenly through the neck.',
          fix: 'Move both wrists through overhead at the exact same tempo.',
        },
      ],
      safetyNotes: [
        'Skip this exercise if you have a history of shoulder dislocation, joint instability, acute impingement, or rotator cuff tear unless cleared by a clinician.',
        'Stop immediately if sharp or catching pain appears inside the joint — only a broad muscular stretch is acceptable.',
      ],
      easierVariant: 'Extra-Wide Band Pass-Through or Partial Overhead Y-Arc (stop directly overhead)',
      harderVariant: 'Slightly narrower grip over time or PVC-pipe pass-through (zero band stretch)',
    },
    relatedSlugs: ['doorway-chest-stretch', 'band-pull-apart', 'dumbbell-overhead-press'],
    sources: [
      {
        title: 'Healthline — Shoulder Mobility Exercises and Stretches',
        url: 'https://www.healthline.com/health/shoulder-mobility-exercises',
      },
      {
        title: '[P]rehab — Shoulder Pass Through with Band',
        url: 'https://theprehabguys.com/vimeo-video/shoulder-pass-through-band/',
      },
      {
        title: 'BarBend — Upper-Body Warm-Up (Shoulder Pass-Through)',
        url: 'https://barbend.com/upper-body-warm-up/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
];
