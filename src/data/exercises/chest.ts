import type { Exercise } from '../../types/exercise';

export const CHEST_EXERCISES: Exercise[] = [
  {
    slug: 'push-up',
    name: 'Push-Up',
    altNames: ['Press-Up', 'Bodyweight Chest Press', 'Standard Push-Up'],
    category: 'strength',
    primaryMuscle: 'mid-lower-chest',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'push',
    grip: 'Palms flat, slightly wider than shoulders, fingers splayed',
    starterPrescription: '3 × 8–12 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Inhale slowly on the way down; exhale as you push the floor away.',
    activations: [
      { muscleId: 'mid-lower-chest', label: 'Mid/Lower Chest', role: 'primary', percentEstimate: 55 },
      { muscleId: 'triceps', label: 'Triceps', role: 'secondary', percentEstimate: 20 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid', role: 'secondary', percentEstimate: 15 },
      { muscleId: 'abs', label: 'Abs (Plank Brace)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'pushup-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Hands under/slightly outside shoulders, glutes & abs braced, rigid head-to-heel line.',
        svgComponentKey: 'pushup-setup',
      },
      {
        id: 'pushup-2',
        phaseLabel: '2. Descent',
        cueCaption: 'Lower chest ~1–2 in above floor with elbows angled back ~45° from ribs (arrow shape).',
        svgComponentKey: 'pushup-bottom',
      },
      {
        id: 'pushup-3',
        phaseLabel: '3. Press Up',
        cueCaption: 'Push the floor away evenly to straight arms without letting the hips sag or pike.',
        svgComponentKey: 'pushup-press',
      },
    ],
    anatomyImage: {
      src: '/illustrations/push-up.webp',
      alt: 'Medical-textbook style anatomical illustration of a standard push-up highlighting primary chest muscles in red, secondary shoulders and triceps in orange, and stabilizing core and quads in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 side view • mid-descent',
    },
    formGuide: {
      summary:
        'A closed-chain bodyweight horizontal press that builds chest, front shoulder, tricep, and deep core stability with zero equipment required.',
      steps: [
        {
          title: 'Set your high plank base',
          instruction:
            'Place palms flat on the floor slightly wider than shoulder-width, directly beneath your shoulders with fingers pointing forward and splayed. Step feet back about hip-width onto the balls of your feet.',
        },
        {
          title: 'Pack shoulders & lock body line',
          instruction:
            'Draw your shoulder blades gently down toward your back pockets, squeeze your glutes, and brace your abdominals as if preparing for a light punch so your head, shoulders, hips, and heels form one straight line.',
        },
        {
          title: 'Lower with ~45° elbow tracking',
          instruction:
            'Inhale and bend your elbows back at roughly 30–45° relative to your torso (forming an arrow shape, not a T-bar). Lower until your chest hovers just above the floor while keeping your gaze slightly ahead of your fingertips.',
        },
        {
          title: 'Drive the floor away',
          instruction:
            'Exhale and press evenly through your palms to return to straight arms, letting the shoulder blades glide gently apart at the top without forcefully hyperextending the elbows.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Maintain a rigid ear–shoulder–hip–heel straight line on every rep.' },
        { category: 'Grip', cue: 'Spread fingers firmly into the floor; screw hands gently outward for wrist and shoulder stability.' },
        { category: 'Bracing', cue: 'Keep ribs tucked down, glutes squeezed, and quads tense so the lower back never sags.' },
        { category: 'Breathing', cue: 'Inhale continuously during the lowering phase; exhale past the midpoint as you press up.' },
        { category: 'ROM', cue: 'Lower chest to ~1–2 inches above the floor (or lightly to a mat) and extend fully at the top.' },
      ],
      commonMistakes: [
        {
          mistake: 'Elbows flaring out to 90° ("T" shape)',
          whyItMatters: 'Internally rotates the upper arm and increases shoulder-joint impingement stress.',
          fix: 'Keep elbows angled back around 30–45° from the sides of your ribs.',
        },
        {
          mistake: 'Hips sagging toward the floor',
          whyItMatters: 'Hyperextends the lower back and breaks core tension.',
          fix: 'Squeeze your glutes and lightly tuck your pelvis before starting the descent.',
        },
        {
          mistake: 'Head dropping or chin jutting forward',
          whyItMatters: 'Creates neck tension and tricks you into thinking depth is deeper than it is.',
          fix: 'Fix your eyes ~12 inches ahead of your fingertips so the neck stays neutral.',
        },
      ],
      safetyNotes: [
        'Use push-up handles or dumbbells if flat wrist extension causes discomfort.',
        'End the set as soon as your hip line breaks — crisp reps build strength faster than grinding half-reps.',
      ],
      easierVariant: 'Incline Push-Up (hands elevated on a sturdy bench, counter, or wall)',
      harderVariant: 'Decline Push-Up (feet elevated) or 3-second pause just above the floor',
    },
    relatedSlugs: ['barbell-bench-press', 'dumbbell-overhead-press', 'dead-bug'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Push-Ups',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/41/push-ups/',
      },
      {
        title: 'NASM — Proper Push-Up Form and Technique Guide',
        url: 'https://www.nasm.org/resources/blog/proper-push-up-form-and-technique-a-complete-guide',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'barbell-bench-press',
    name: 'Barbell Bench Press',
    altNames: ['Flat Bench Press', 'Chest Press'],
    category: 'strength',
    primaryMuscle: 'mid-lower-chest',
    bodyViews: ['front'],
    equipment: 'barbell',
    difficulty: 'intermediate',
    mechanic: 'compound',
    force: 'push',
    grip: 'Overhand, thumbs wrapped, wrists stacked vertically (~1.5× shoulder width)',
    starterPrescription: '3 × 6–10 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Deep breath and brace before lowering; exhale after passing the sticking point.',
    activations: [
      { muscleId: 'mid-lower-chest', label: 'Mid/Lower Chest', role: 'primary', percentEstimate: 60 },
      { muscleId: 'triceps', label: 'Triceps', role: 'secondary', percentEstimate: 20 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid', role: 'secondary', percentEstimate: 15 },
      { muscleId: 'rhomboids-mid-back', label: 'Rhomboids & Mid Back (Base)', role: 'stabilizer', percentEstimate: 5 },
    ],
    vectorFrames: [
      {
        id: 'bench-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Eyes under bar, feet planted flat, shoulder blades pinched down & back, wrists straight.',
        svgComponentKey: 'bench-setup',
      },
      {
        id: 'bench-2',
        phaseLabel: '2. Bottom Touch',
        cueCaption: 'Lower bar to lower-mid chest with elbows tucked ~45–60° and glutes flat on the bench.',
        svgComponentKey: 'bench-bottom',
      },
      {
        id: 'bench-3',
        phaseLabel: '3. J-Arc Press',
        cueCaption: 'Press slightly back and up along a smooth J-curve until stacked over the shoulders.',
        svgComponentKey: 'bench-press',
      },
    ],
    anatomyImage: {
      src: '/illustrations/barbell-bench-press.webp',
      alt: 'Medical-textbook style anatomical illustration of the barbell bench press bottom position highlighting primary chest in red, secondary shoulders and triceps in orange, and stabilizing core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 elevated view • bottom hover',
    },
    formGuide: {
      summary:
        'The benchmark bilateral barbell pressing lift for building chest, anterior deltoid, and tricep strength along a controlled lower-and-press J-curve path.',
      steps: [
        {
          title: 'Anchor five points of contact',
          instruction:
            'Lie on the flat bench with your eyes directly beneath the barbell. Plant both feet flat on the floor with knees near 90° and keep your head, upper back, and glutes solidly connected to the pad.',
        },
        {
          title: 'Set shoulder blades & safe grip',
          instruction:
            'Pinch your shoulder blades gently down and back ("into your back pockets") to create a stable upper-back shelf and a light natural lower-back arch. Grip the bar overhand with thumbs wrapped fully around and wrists stacked straight over your forearms.',
        },
        {
          title: 'Unrack & lower to lower-mid chest',
          instruction:
            'Press the bar out until centered directly above your shoulders. Take a deep breath, brace your torso, and lower steadily until the bar lightly touches your lower-mid chest (around nipple/sternum line) with elbows angled ~45–60° from your ribs.',
        },
        {
          title: 'Drive up and slightly back',
          instruction:
            'Without bouncing off your chest or lifting your hips, drive firmly through your feet and press the barbell up and slightly back over your shoulder joints. Exhale steadily past the midpoint, lock out smoothly, and reset your breath.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Wrists remain stacked vertically above the elbows — avoid letting knuckles tip backward.' },
        { category: 'Grip', cue: 'Always wrap thumbs completely around the bar (never a thumbless suicide grip).' },
        { category: 'Bracing', cue: 'Upper back stays pinned and retracted; glutes stay flat on the bench throughout.' },
        { category: 'Breathing', cue: 'Inhale deeply before lowering; exhale steadily after clearing the bottom sticking point.' },
        { category: 'ROM', cue: 'Controlled light chest touch with a brief pause — zero ribcage bouncing.' },
      ],
      commonMistakes: [
        {
          mistake: 'Flaring elbows straight out to 90°',
          whyItMatters: 'Stresses the front shoulder capsule and shortens mechanical pressing leverage.',
          fix: 'Tuck elbows roughly 45–60° from your sides and touch slightly lower on the chest.',
        },
        {
          mistake: 'Bouncing the barbell off the sternum',
          whyItMatters: 'Risks rib injury and uses elastic rebound instead of chest muscle strength.',
          fix: 'Pause quietly for 1 full second lightly on the chest before pressing.',
        },
        {
          mistake: 'Hips lifting off the bench during hard reps',
          whyItMatters: 'Turns the press into an uncontrolled decline arch and reduces spinal stability.',
          fix: 'Drive leg tension horizontally toward your head while keeping glutes glued down.',
        },
      ],
      safetyNotes: [
        'Use a power rack with safety pins set slightly below your chest touch level (or train with a qualified spotter).',
        'Never leave collars off when pressing near heavy fatigue, unless training solo without safeties (prefer safeties instead).',
      ],
      easierVariant: 'Dumbbell Bench Press or standard bodyweight Push-Up',
      harderVariant: '2-Second Competition-Pause Barbell Bench Press',
    },
    relatedSlugs: ['push-up', 'dumbbell-overhead-press', 'lat-pulldown'],
    sources: [
      {
        title: 'Stronger By Science — How to Bench Press: The Definitive Guide',
        url: 'https://www.strongerbyscience.com/how-to-bench/',
      },
      {
        title: 'ExRx.net — Barbell Bench Press Exercise Guide',
        url: 'https://exrx.net/WeightExercises/PectoralSternal/BBBenchPress',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'incline-dumbbell-press',
    name: 'Incline Dumbbell Press',
    altNames: ['Incline DB Bench Press', 'Clavicular Chest Press'],
    category: 'strength',
    primaryMuscle: 'upper-chest',
    bodyViews: ['front'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'push',
    grip: 'Overhand/neutral-angled ~30–45°, thumbs wrapped securely',
    starterPrescription: '3 × 8–12 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Inhale steadily lowering dumbbells to upper chest; exhale driving them up.',
    activations: [
      { muscleId: 'upper-chest', label: 'Upper Chest (Clavicular)', role: 'primary', percentEstimate: 50 },
      { muscleId: 'mid-lower-chest', label: 'Mid/Lower Chest', role: 'secondary', percentEstimate: 12 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid', role: 'secondary', percentEstimate: 20 },
      { muscleId: 'triceps-lateral-head', label: 'Triceps (Lateral Head)', role: 'secondary', percentEstimate: 6 },
      { muscleId: 'triceps-medial-head', label: 'Triceps (Medial Head)', role: 'secondary', percentEstimate: 4 },
      { muscleId: 'serratus-anterior', label: 'Serratus Anterior (Stabilize)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'inclpress-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Bench set 30–45°, shoulder blades pinched back, feet flat, dumbbells stacked over upper chest.',
        svgComponentKey: 'inclpress-setup',
      },
      {
        id: 'inclpress-2',
        phaseLabel: '2. Lower & Stretch',
        cueCaption: 'Lower over 3s to chest level with elbows tucked ~45° from ribs; pause 1s without bouncing.',
        svgComponentKey: 'inclpress-bottom',
      },
      {
        id: 'inclpress-3',
        phaseLabel: '3. Press Up',
        cueCaption: 'Press smoothly up and slightly inward over upper chest without clanking handles together.',
        svgComponentKey: 'inclpress-press',
      },
    ],
    anatomyImage: {
      src: '/illustrations/incline-dumbbell-press.webp',
      alt: 'Medical-textbook style anatomical illustration of the incline dumbbell press highlighting primary upper chest fibers in red, secondary front deltoids and triceps in orange, and stabilizing serratus anterior in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 incline side view • mid-press',
    },
    formGuide: {
      summary:
        'A dumbbell horizontal-incline press angled at 30–45° to emphasize the clavicular (upper) chest while allowing a natural, joint-friendly shoulder path.',
      steps: [
        {
          title: 'Set bench to 30–45°',
          instruction:
            'Adjust the backrest to roughly 30° for stronger upper-chest emphasis (or up to 45° if comfortable). Going steeper shifts too much tension onto the front deltoids.',
        },
        {
          title: 'Kick up & anchor shoulder blades',
          instruction:
            'Rest the dumbbells on your thighs, kick them smoothly up as you lean back, and plant both feet flat on the floor. Pinch your shoulder blades down and back against the pad with glutes grounded.',
        },
        {
          title: 'Lower steadily along a ~45° tuck',
          instruction:
            'Start with arms extended over your upper chest and palms slightly angled. Inhale and lower over 3 seconds until the handles reach roughly collarbone/upper-chest depth, keeping elbows angled ~45° from your torso.',
        },
        {
          title: 'Press smoothly over the shoulders',
          instruction:
            'Pause quietly for 1 second in the stretch, then exhale and press straight upward and slightly inward until arms straighten cleanly above your upper chest — stop just short of clanking the dumbbells.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Backrest stays between 30° and 45°; forearms remain vertical beneath handles.' },
        { category: 'Grip', cue: 'Thumbs wrapped completely around handles with wrists stacked straight.' },
        { category: 'Stance', cue: 'Feet planted solidly flat on the floor throughout every rep.' },
        { category: 'Bracing', cue: 'Shoulder blades retracted down into the bench; glutes never lift off the seat.' },
        { category: 'ROM', cue: 'Controlled chest-level stretch at bottom with a quiet 1-second pause.' },
      ],
      commonMistakes: [
        {
          mistake: 'Setting the bench too steep (60°+)',
          whyItMatters: 'Turns the lift into an overhead-leaning shoulder press and reduces upper-chest recruitment.',
          fix: 'Drop the bench back to 30° (usually 1–2 notches up from flat).',
        },
        {
          mistake: 'Flaring elbows straight out at 90°',
          whyItMatters: 'Increases stress on the front shoulder capsule.',
          fix: 'Tuck elbows slightly forward (~45° from ribs) with palms angled mildly inward.',
        },
        {
          mistake: 'Clanking dumbbells violently at the top',
          whyItMatters: 'Drops muscular tension and jostles shoulder stability.',
          fix: 'Stop pressing once arms are stacked straight above shoulders, keeping a ~2–3 in gap.',
        },
      ],
      safetyNotes: [
        'Return weights to your knees first before sitting up — avoid dropping heavy dumbbells sideways onto the floor.',
        'Stop descending immediately if sharp pinching appears in the front of the shoulder; test a slightly narrower neutral grip.',
      ],
      easierVariant: 'Lighter Neutral-Grip Incline Dumbbell Press',
      harderVariant: '2-Second Bottom Pause or Alternating Single-Arm Incline Press',
    },
    relatedSlugs: ['barbell-bench-press', 'push-up', 'dumbbell-overhead-press'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Incline Chest Press',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/25/incline-chest-press/',
      },
      {
        title: 'WeightTraining.Guide — Incline Dumbbell Bench Press Instructions',
        url: 'https://weighttraining.guide/exercises/incline-dumbbell-bench-press/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'scapular-push-up',
    name: 'Scapular Push-Up',
    altNames: ['Scapula Push-Up', 'Push-Up Plus (Scapular Isolation)', 'Serratus Push-Up'],
    category: 'strength',
    primaryMuscle: 'serratus-anterior',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'push',
    grip: 'Palms flat under shoulders, fingers splayed, elbows locked straight',
    starterPrescription: '3 × 10–15 slow reps',
    tempo: { eccentric: 2, bottomPause: 1, concentric: 2, topPause: 2 },
    breathing: 'Inhale as shoulder blades glide together; exhale pushing the upper back tall.',
    activations: [
      { muscleId: 'serratus-anterior', label: 'Serratus Anterior', role: 'primary', percentEstimate: 62 },
      { muscleId: 'mid-lower-chest', label: 'Mid/Lower Chest (Support)', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid', role: 'stabilizer', percentEstimate: 10 },
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Plank Brace)', role: 'stabilizer', percentEstimate: 12 },
    ],
    vectorFrames: [
      {
        id: 'scappush-1',
        phaseLabel: '1. Plank Setup',
        cueCaption: 'High plank with hands under shoulders, elbows locked straight, neutral head-to-heel line.',
        svgComponentKey: 'scappush-setup',
      },
      {
        id: 'scappush-2',
        phaseLabel: '2. Retract',
        cueCaption: 'Keep elbows straight and let chest sink slightly as shoulder blades glide together.',
        svgComponentKey: 'scappush-retract',
      },
      {
        id: 'scappush-3',
        phaseLabel: '3. Protract ("Plus")',
        cueCaption: 'Push palms firmly away, spreading shoulder blades wide around ribs; hold 1–2s.',
        svgComponentKey: 'scappush-protract',
      },
    ],
    anatomyImage: {
      src: '/illustrations/scapular-push-up.webp',
      alt: 'Medical-textbook style anatomical illustration of a scapular push-up protraction phase highlighting primary serratus anterior along the ribs in red, secondary chest support in orange, and stabilizing core and front delts in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 elevated plank view • peak protraction',
    },
    formGuide: {
      summary:
        'A straight-arm scapular control drill isolating protraction and retraction to strengthen the serratus anterior, stabilize the shoulder blades, and upgrade pressing mechanics.',
      steps: [
        {
          title: 'Set a rigid high-plank position',
          instruction:
            'Place palms directly beneath your shoulders with fingers spread wide and step feet back hip-width apart. Brace your abs and glutes so your body forms a straight line from ears to heels.',
        },
        {
          title: 'Lock elbows straight (do not bend)',
          instruction:
            'Keep your arms completely straight throughout every rep — imagine rigid pillars connecting your hands to your shoulders. All motion comes strictly from the shoulder blades gliding on the rib cage.',
        },
        {
          title: 'Retract smoothly into the sink',
          instruction:
            'Inhale and let your chest drop 1–2 inches toward the floor by allowing your shoulder blades to pinch gently together toward your spine. Keep your lower back and hips still.',
        },
        {
          title: 'Protract tall & hold',
          instruction:
            'Exhale and actively push the floor away through your palms, spreading your shoulder blades wide around your ribs so your upper back domes slightly. Hold 2 seconds cleanly before repeating.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Ear–shoulder–hip–heel line stays locked; neck stays neutral looking down.' },
        { category: 'Grip', cue: 'Spread fingers evenly and keep wrists stacked directly beneath shoulders.' },
        { category: 'Bracing', cue: 'Abs and glutes stay engaged so the lower back never sags during retraction.' },
        { category: 'Breathing', cue: 'Inhale gently lowering into retraction; exhale pushing up into protraction.' },
        { category: 'ROM', cue: 'Small, crisp 2–3 inch glide purely at the shoulder blades with zero elbow bend.' },
      ],
      commonMistakes: [
        {
          mistake: 'Bending the elbows into a mini push-up',
          whyItMatters: 'Shifts work to the triceps and chest instead of isolating the serratus anterior.',
          fix: 'Keep arms completely straight; perform against a wall first to feel pure blade motion.',
        },
        {
          mistake: 'Sagging the hips or arching the lower back',
          whyItMatters: 'Simulates chest drop using the lumbar spine instead of scapular retraction.',
          fix: 'Freeze pelvis and ribs solid before moving only between the shoulder blades.',
        },
        {
          mistake: 'Shrugging shoulders up toward the ears',
          whyItMatters: 'Lets upper traps hijack the movement and builds neck tension.',
          fix: 'Slide shoulder blades wide and slightly down around the ribs — keep neck long.',
        },
      ],
      safetyNotes: [
        'Use push-up handles or an elevated bench if flat wrist extension causes discomfort.',
        'Great as a warm-up before bench presses, push-ups, or overhead work.',
      ],
      easierVariant: 'Wall or Incline-Bench Scapular Push-Up (or Kneeling Scapular Push-Up)',
      harderVariant: 'Full Push-Up Plus (standard push-up finished with a 2s scapular protraction)',
    },
    relatedSlugs: ['push-up', 'prone-y-raise', 'plank'],
    sources: [
      {
        title: 'Decker et al. (PubMed) — Serratus Anterior Muscle Activity During Selected Rehabilitation Exercises',
        url: 'https://pubmed.ncbi.nlm.nih.gov/10569366/',
      },
      {
        title: 'Ekstrom et al. (PubMed) — Surface Electromyographic Analysis of Exercises for the Trapezius and Serratus Anterior Muscles',
        url: 'https://pubmed.ncbi.nlm.nih.gov/12774999/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'doorway-chest-stretch',
    name: 'Doorway Chest Stretch',
    altNames: ['Doorframe Pec Stretch', '90/90 Doorway Stretch', 'Pectoral Doorway Stretch'],
    category: 'stretch',
    timingMode: 'hold',
    holdProfile: { holdSeconds: 30, sidesLabel: 'per side', restSeconds: 15, roundsLabel: '2–3 rounds' },
    primaryMuscle: 'chest',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'isometric',
    grip: 'No equipment — forearm and palm resting flat against doorframe',
    starterPrescription: '2–3 × 30 sec hold / side',
    tempo: { eccentric: 2, bottomPause: 30, concentric: 2, topPause: 0 },
    breathing: 'Slow, relaxed nasal breaths — ease slightly deeper only on a calm exhale.',
    activations: [
      { muscleId: 'mid-lower-chest', label: 'Mid & Lower Chest', role: 'primary', percentEstimate: 44 },
      { muscleId: 'upper-chest', label: 'Upper Chest', role: 'primary', percentEstimate: 26 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid', role: 'secondary', percentEstimate: 20 },
      { muscleId: 'biceps', label: 'Biceps (Long Head Tension)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'doorchest-1',
        phaseLabel: '1. 90° Doorframe Setup',
        cueCaption: 'Bend working elbow to 90° at shoulder height with forearm flat on jamb and tall spine.',
        svgComponentKey: 'doorchest-setup',
      },
      {
        id: 'doorchest-2',
        phaseLabel: '2. Step & Lean Forward',
        cueCaption: 'Step forward into a gentle split stance and lean smoothly until the chest opens; hold 30s.',
        svgComponentKey: 'doorchest-lean',
      },
      {
        id: 'doorchest-3',
        phaseLabel: '3. Rib & Shoulder Check',
        cueCaption: 'Keep ribs stacked down, shoulder blade relaxed away from ear, and exhale slowly without pinching.',
        svgComponentKey: 'doorchest-cue',
      },
    ],
    anatomyImage: {
      src: '/illustrations/doorway-chest-stretch.webp',
      alt: 'Medical-textbook style anatomical illustration of a doorway chest stretch highlighting the pectoralis major in red, anterior deltoid in orange, and biceps in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 standing doorway view • 30-second static hold',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A simple static chest-opening stretch that lengthens tight pectoral and front-shoulder tissues to counter rounded desk posture and improve comfortable overhead range.',
      steps: [
        {
          title: 'Brace your arm in a 90° goalpost',
          instruction:
            'Stand beside an open doorframe and raise one arm so your elbow aligns roughly at shoulder height with a 90° bend. Plant your palm and forearm comfortably flat against the vertical frame.',
        },
        {
          title: 'Set a tall split stance',
          instruction:
            'Step your same-side foot (or opposite foot) smoothly forward into a balanced split stance. Keep your head tall, shoulders relaxed down away from your ears, and lower ribs lightly knitted toward your pelvis.',
        },
        {
          title: 'Lean forward until mild chest tension',
          instruction:
            'Shift your body weight slowly forward through the doorway as a single unit until you feel a broad, pleasant stretch across the front of your chest — never a sharp pinch in the front shoulder capsule.',
        },
        {
          title: 'Hold, breathe & switch sides',
          instruction:
            'Hold calmly for 30 seconds while taking slow, steady exhales, then step back smoothly to release tension before matching the same hold on the opposite side.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Ear, shoulder, and pelvis move forward together as one tall column.' },
        { category: 'Stance', cue: 'Use a staggered split stance so you can dial stretch intensity gradually with your legs.' },
        { category: 'Bracing', cue: 'Keep lower ribs down — avoid arching the lower back to fake extra forward lean.' },
        { category: 'Breathing', cue: 'Continuous slow nasal or pursed-lip exhales calm protective muscle tension.' },
        { category: 'ROM', cue: 'Aim for a mild 5/10 muscular stretch across the pec belly, zero front-joint pinching.' },
      ],
      commonMistakes: [
        {
          mistake: 'Flaring the ribs and arching the lower back',
          whyItMatters: 'Moves motion into the lumbar spine instead of actually lengthening the chest.',
          fix: 'Lightly brace your abs and shift hips forward softly while keeping ribs tucked.',
        },
        {
          mistake: 'Shrugging the shoulder up toward the ear',
          whyItMatters: 'Compresses upper-shoulder space and increases neck tension.',
          fix: 'Lower the elbow 1–2 inches below shoulder height and draw the shoulder blade softly down.',
        },
        {
          mistake: 'Leaning too aggressively into sharp joint pain',
          whyItMatters: 'Can irritate anterior shoulder capsule structures instead of stretching muscle.',
          fix: 'Back off slightly until the sensation stays broad across the chest muscle belly.',
        },
      ],
      safetyNotes: [
        'Skip aggressive end-range holds if you have a history of anterior shoulder instability or recent dislocation.',
        'Adjust elbow height slightly higher or lower to emphasize different pectoral fiber angles comfortably.',
      ],
      easierVariant: 'Lower-elbow Doorway Stretch (hand lower than shoulder) or Gentle Corner Chest Stretch',
      harderVariant: 'Bilateral Two-Arm Doorway Chest Stretch held for 45 seconds (ribs stacked)',
    },
    relatedSlugs: ['band-shoulder-pass-through', 'band-pull-apart', 'scapular-push-up'],
    sources: [
      {
        title: 'ACE Fitness — 5 Chest Stretch Variations to Improve Flexibility',
        url: 'https://www.acefitness.org/resources/everyone/blog/5657/5-chest-stretch-variations/',
      },
      {
        title: 'Higuchi et al. (PubMed, PMID 34766072) — Acute Effects of Doorway Stretch on Glenohumeral Rotational ROM and Scapular Position (2021)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34766072/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'smith-machine-incline-press',
    name: 'Smith Machine Incline Press',
    altNames: ['Smith Incline Bench Press', 'Guided Incline Chest Press', 'Smith Machine Incline Bench Press'],
    category: 'strength',
    timingMode: 'reps',
    primaryMuscle: 'upper-chest',
    bodyViews: ['front'],
    equipment: 'smith-machine',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'push',
    grip: 'Overhand, thumbs wrapped fully, wrists straight (~1.25–1.5× shoulder width)',
    starterPrescription: '3 × 8–12 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Inhale lowering along the fixed vertical track to your upper chest; exhale pressing up cleanly.',
    activations: [
      { muscleId: 'upper-chest', label: 'Upper Chest (Clavicular)', role: 'primary', percentEstimate: 54 },
      { muscleId: 'mid-lower-chest', label: 'Mid/Lower Chest', role: 'secondary', percentEstimate: 12 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid', role: 'secondary', percentEstimate: 20 },
      { muscleId: 'triceps-lateral-head', label: 'Triceps (Lateral Head)', role: 'secondary', percentEstimate: 8 },
      { muscleId: 'triceps-medial-head', label: 'Triceps (Medial Head)', role: 'secondary', percentEstimate: 6 },
    ],
    vectorFrames: [
      {
        id: 'smithincl-1',
        phaseLabel: '1. Bench & Bar Setup',
        cueCaption: '30°–45° bench aligned so upper chest sits directly under the vertical bar path; safety stops set.',
        svgComponentKey: 'smithincl-setup',
      },
      {
        id: 'smithincl-2',
        phaseLabel: '2. Lower to Upper Chest',
        cueCaption: 'Lower steadily along the fixed rail with ~45° elbow tuck to upper chest hover; pause 1s with stops set.',
        svgComponentKey: 'smithincl-bottom',
      },
      {
        id: 'smithincl-3',
        phaseLabel: '3. Press & Re-Rack',
        cueCaption: 'Exhale pressing straight up the track to extended arms; rotate wrists firmly until both hooks lock securely.',
        svgComponentKey: 'smithincl-press',
      },
    ],
    anatomyImage: {
      src: '/illustrations/smith-machine-incline-press.webp',
      alt: 'Medical-textbook style anatomical illustration of the Smith machine incline press highlighting primary upper chest fibers in red, secondary mid chest, front deltoids, and triceps in orange, and fixed vertical bar path alignment cues.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 incline bench view • fixed vertical bar path',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A guided-track incline barbell press angled at 30–45° that emphasizes the upper (clavicular) chest while built-in rails and safety stops support controlled, solo pressing.',
      steps: [
        {
          title: 'Set the incline bench & safety stops',
          instruction:
            'Center an adjustable bench inside the Smith machine at a 30–45° incline (lower end favors upper chest over front shoulders). Slide the bench forward or back using an empty-bar test rep so the fixed bar descends straight down to your upper chest just below the clavicles, and lock the safety stops just beneath that lowest point.',
        },
        {
          title: 'Anchor your back & set a wrapped grip',
          instruction:
            'Sit solidly back with feet planted flat on the floor, glutes glued to the seat, and shoulder blades pinched gently down and back against the backrest. Grip the bar overhand slightly wider than shoulder-width with thumbs wrapped completely around and wrists stacked straight.',
        },
        {
          title: 'Twist to unlock & lower along ~45° tuck',
          instruction:
            'Press slightly upward, rotate your wrists smoothly to clear the rail hooks, and inhale as you lower the bar over 3 seconds toward your upper chest while keeping elbows angled roughly 45° from your torso — never flared out straight sideways.',
        },
        {
          title: 'Press smoothly & twist wrists to re-rack',
          instruction:
            'Pause quietly for 1 second hovering lightly at upper chest level without bouncing. Exhale and drive straight up the vertical track to strong arm extension. After the final rep, rotate wrists firmly until both hooks seat solidly onto the rack pegs before releasing your grip.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Bench angle stays 30–45° with the vertical bar tracking directly to upper chest below the collarbones.' },
        { category: 'Grip', cue: 'Thumbs wrapped fully around the bar with wrists stacked straight beneath knuckles during the press.' },
        { category: 'Stance', cue: 'Feet planted flat and motionless on the floor; glutes stay down on the pad.' },
        { category: 'Bracing', cue: 'Shoulder blades stay retracted and depressed into the incline bench throughout every rep.' },
        { category: 'Breathing', cue: 'Inhale continuously on the 3s descent; exhale smoothly driving past the sticking point.' },
        { category: 'ROM', cue: 'Controlled lower to upper-chest hover (never slamming stops) and full smooth extension at top.' },
      ],
      commonMistakes: [
        {
          mistake: 'Setting the bench too high (60°+) or misaligned under the rail',
          whyItMatters: 'Shifts load off the upper chest onto the front deltoids or forces the bar awkward toward the throat or lower belly.',
          fix: 'Use a 30–45° backrest and run one empty-bar rehearsal rep to center the upper chest right below the rail.',
        },
        {
          mistake: 'Flaring elbows straight out to 90°',
          whyItMatters: 'Increases stress on the front shoulder capsule along the rigid fixed path.',
          fix: 'Keep elbows tucked roughly 45° relative to your ribs so forearms remain cleanly stacked.',
        },
        {
          mistake: 'Skipping safety stops or failing to double-check locked hooks',
          whyItMatters: 'Creates avoidable trapping risk if fatigue hits unexpectedly mid-set.',
          fix: 'Always position both safety stops just beneath your chest-level touch point and visually confirm hooks are latched before letting go.',
        },
      ],
      safetyNotes: [
        'Smith machine bars vary widely in starting weight (many are counterbalanced to feel like 10–25 lb instead of a 45 lb / 20 kg Olympic barbell) — check the machine label before logging load.',
        'If the machine uses an angled rail rather than a vertical track, orient the bench so the bar travels upward and slightly back over your shoulders.',
      ],
      easierVariant: 'Light Empty-Bar or Counterbalanced Smith Incline Press focusing on slow 3s descents',
      harderVariant: '2-Second Paused Upper-Chest Hover or Higher-Tension Slow Eccentric (4s lower)',
    },
    relatedSlugs: ['incline-dumbbell-press', 'barbell-bench-press', 'smith-machine-squat'],
    sources: [
      {
        title: 'WeightTraining.Guide — Smith Machine Incline Bench Press Instructions',
        url: 'https://weighttraining.guide/exercises/smith-machine-incline-bench-press/',
      },
      {
        title: 'Lauver et al. (PubMed, PMID 25799093) — Influence of Bench Angle on Upper Extremity Muscular Activation During Bench Press Exercise (2016)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/25799093/',
      },
      {
        title: 'Marcos-Frutos et al. (PubMed, PMID 39740659) — Comparative Effects of the Free Weights and Smith Machine Squat and Bench Press (2025)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39740659/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
];
