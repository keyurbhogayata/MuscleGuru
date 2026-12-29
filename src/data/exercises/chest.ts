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
];
