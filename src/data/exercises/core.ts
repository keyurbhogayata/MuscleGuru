import type { Exercise } from '../../types/exercise';

export const CORE_EXERCISES: Exercise[] = [
  {
    slug: 'dead-bug',
    name: 'Dead Bug',
    altNames: ['Supine Dead Bug', 'Alternating Dead Bug'],
    category: 'strength',
    primaryMuscle: 'abs',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'isometric',
    grip: 'No equipment — arms straight over shoulders',
    starterPrescription: '3 × 8 slow reps / side',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 2, topPause: 1 },
    breathing: 'Slow, full exhale while reaching opposite arm & leg away; inhale returning to center.',
    activations: [
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Abs)', role: 'primary', percentEstimate: 76 },
      { muscleId: 'hip-flexors', label: 'Hip Flexors', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Control)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'deadbug-1',
        phaseLabel: '1. Tabletop',
        cueCaption: 'Lie supine with arms vertical, knees bent 90°/90°, and lower back pressed flat on mat.',
        svgComponentKey: 'deadbug-setup',
      },
      {
        id: 'deadbug-2',
        phaseLabel: '2. Reach Out',
        cueCaption: 'Exhale and extend opposite arm & leg low without letting your lower back arch up.',
        svgComponentKey: 'deadbug-reach',
      },
      {
        id: 'deadbug-3',
        phaseLabel: '3. Return',
        cueCaption: 'Draw limbs smoothly back to 90°/90° tabletop, then switch smoothly to the other side.',
        svgComponentKey: 'deadbug-return',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dead-bug.webp',
      alt: 'Medical-textbook style anatomical illustration of the supine dead bug exercise showing primary core and abdominal muscles in red, secondary hip flexors in orange, and stabilizing shoulders in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Low side-3/4 view • full reach',
    },
    formGuide: {
      summary:
        'A spine-friendly anti-extension core drill that trains deep abdominal bracing while your opposite arm and leg move independently without arching the lower back.',
      steps: [
        {
          title: 'Set the 90°/90° tabletop start',
          instruction:
            'Lie flat on your back on a mat. Reach both arms straight up toward the ceiling directly over your shoulders, then lift both legs so hips and knees each sit at a clean 90° angle (shins parallel to the floor).',
        },
        {
          title: 'Flatten the lower back gently',
          instruction:
            'Exhale lightly to pull your lower ribs down toward your hips and press the small of your back gently against the mat — imagine squishing a rolled towel underneath your waist so zero gap opens.',
        },
        {
          title: 'Extend opposite arm & leg slowly',
          instruction:
            'Slowly exhale as you extend your right arm overhead and straighten your left leg out low toward the floor. Stop just before the lower back tries to arch — your non-moving arm and leg stay completely frozen.',
        },
        {
          title: 'Return & alternate smoothly',
          instruction:
            'Pause for 1 calm beat hovering above the floor, then inhale as you glide both limbs smoothly back to the vertical 90°/90° start before repeating on the opposite diagonal.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Lower back stays continuously flush against the floor throughout every extension.' },
        { category: 'Bracing', cue: 'Ribs stay gently knitted downward — avoid letting the ribcage flare up as arms reach overhead.' },
        { category: 'Breathing', cue: 'Use a steady, long exhale through pursed lips while extending away.' },
        { category: 'ROM', cue: 'Only lower your heel as far as you can keep your spine completely quiet.' },
      ],
      commonMistakes: [
        {
          mistake: 'Lower back arching off the mat at full reach',
          whyItMatters: 'Means the hip flexors took over and deep core bracing was lost.',
          fix: 'Extend the leg at a higher diagonal angle (45°) until core strength improves.',
        },
        {
          mistake: 'Rushing through sloppy bike-kick reps',
          whyItMatters: 'Momentum removes the entire anti-extension training effect.',
          fix: 'Count a slow 3-second reach, 1-second hover pause, and 2-second return.',
        },
        {
          mistake: 'Moving the non-working limbs inward toward the chest',
          whyItMatters: 'Cheats leverage and lets the lower back relax passively.',
          fix: 'Keep the stationary knee directly over the hip joint and arm vertical.',
        },
      ],
      safetyNotes: [
        'One of the safest foundational core drills for beginners and anyone sensitive to sit-ups or crunches.',
        'Stop extending lower if you feel clicking in the hip or tension shifting into your lower back.',
      ],
      easierVariant: 'Heel-Tap Dead Bug (bend knees and tap heels down lightly without fully straightening legs)',
      harderVariant: 'Light Dumbbell / Banded Dead Bug pressing hands against a wall or yoga ball',
    },
    relatedSlugs: ['push-up', 'barbell-back-squat', 'standing-calf-raise'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Supine Dead Bug',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/147/supine-dead-bug/',
      },
      {
        title: 'NASM Exercise Library — Dead Bug Overview',
        url: 'https://www.nasm.org/resources/exercise-library/dead-bug',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'plank',
    name: 'Plank',
    altNames: ['Forearm Plank', 'Front Plank', 'Low Plank'],
    category: 'strength',
    primaryMuscle: 'abs',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'isometric',
    grip: 'Forearms parallel on floor, elbows directly under shoulders',
    starterPrescription: '3 × 30–45 sec holds',
    tempo: { eccentric: 1, bottomPause: 30, concentric: 1, topPause: 0 },
    breathing: 'Slow, steady continuous breathing — never hold your breath.',
    activations: [
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Abs)', role: 'primary', percentEstimate: 46 },
      { muscleId: 'obliques', label: 'Obliques', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Push Floor)', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus (Posterior Tilt)', role: 'stabilizer', percentEstimate: 12 },
      { muscleId: 'quads', label: 'Quads (Knee Lock)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'plank-1',
        phaseLabel: '1. Setup',
        cueCaption: 'Elbows stacked directly under shoulders, forearms parallel, toes planted hip-width.',
        svgComponentKey: 'plank-setup',
      },
      {
        id: 'plank-2',
        phaseLabel: '2. Active Hold',
        cueCaption: 'Squeeze glutes & quads, pull ribs down, hold a straight head-to-heel line.',
        svgComponentKey: 'plank-hold',
      },
      {
        id: 'plank-3',
        phaseLabel: '3. Breath & Reset',
        cueCaption: 'Push forearms gently into mat and breathe steadily; stop as soon as hips sag.',
        svgComponentKey: 'plank-cue',
      },
    ],
    anatomyImage: {
      src: '/illustrations/plank.webp',
      alt: 'Medical-textbook style anatomical illustration of a forearm plank highlighting primary core and abs in red, secondary shoulders in orange, and stabilizing glutes and quads in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 low side view • isometric hold',
    },
    formGuide: {
      summary:
        'The benchmark anti-extension isometric core hold teaching full-body bracing across the abdominals, glutes, quads, and upper-back shoulder stabilizers.',
      steps: [
        {
          title: 'Anchor forearms & elbows',
          instruction:
            'Kneel on a mat and place your forearms flat and parallel (or lightly clasped fists) with elbows directly beneath your shoulder joints.',
        },
        {
          title: 'Step feet back & straighten body',
          instruction:
            'Step both feet back roughly hip-width onto the balls of your feet and lift your knees cleanly off the mat so ears, shoulders, hips, knees, and heels form one straight diagonal line.',
        },
        {
          title: 'Create total-body tension',
          instruction:
            'Gently push your forearms down into the floor to broaden your upper back, squeeze your glutes and quads firmly, and pull your lower ribs lightly toward your hips.',
        },
        {
          title: 'Breathe continuously & time the set',
          instruction:
            'Keep your gaze down between your wrists so your neck stays neutral, and take slow steady breaths throughout the hold. Lower knees gently as soon as form starts to sag.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Straight ear–shoulder–hip–heel line — avoid both sagging low backs and high piked hips.' },
        { category: 'Bracing', cue: 'Squeeze glutes and quads ~50% so abs work intensely instead of hanging on spine ligaments.' },
        { category: 'Breathing', cue: 'Controlled continuous nasal or pursed-lip breaths — never clench and hold.' },
        { category: 'ROM', cue: 'Hold high-quality shorter sets (20–45s) rather than long shaky holds with poor posture.' },
      ],
      commonMistakes: [
        {
          mistake: 'Lower back sagging toward the mat',
          whyItMatters: 'Shifts load off the abs onto passive lumbar spine structures.',
          fix: 'Tighten your glutes and tilt your belt buckle slightly up toward your ribs.',
        },
        {
          mistake: 'Piking hips high into a triangle',
          whyItMatters: 'Takes tension directly off the abdominals.',
          fix: 'Lower hips slightly until they match shoulder-to-ankle height.',
        },
        {
          mistake: 'Looking straight forward or craning the neck',
          whyItMatters: 'Strains the cervical spine during longer holds.',
          fix: 'Fix your eyes calmly on the mat right between your forearms.',
        },
      ],
      safetyNotes: [
        'Use a folded towel or thicker exercise mat beneath your elbows for comfort.',
        'If shoulder discomfort appears, verify elbows sit directly beneath shoulders rather than far forward.',
      ],
      easierVariant: 'Incline Forearm Plank (forearms resting on a sturdy bench) or Knee Plank',
      harderVariant: 'RKC Hard-Style Plank (10–15s max-tension hold) or Long-Lever Plank',
    },
    relatedSlugs: ['dead-bug', 'push-up', 'dead-hang'],
    sources: [
      {
        title: 'NASM — The Plank: Coaching Progressions and Variations',
        url: 'https://www.nasm.org/resources/wellness-blog/the-plank-coaching-progressions-and-variations-for-every-client',
      },
      {
        title: 'ACE Fitness — 5 Plank Variations to Strengthen Your Core',
        url: 'https://www.acefitness.org/resources/everyone/blog/6255/plank-variations-5-plank-variations-to-strengthen-your-core/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'side-plank',
    name: 'Side Plank',
    altNames: ['Forearm Side Plank', 'Side Bridge'],
    category: 'strength',
    primaryMuscle: 'obliques',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'isometric',
    grip: 'Support forearm flat on mat perpendicular to body, elbow under shoulder',
    starterPrescription: '3 × 20–40 sec holds / side',
    tempo: { eccentric: 1, bottomPause: 30, concentric: 1, topPause: 0 },
    breathing: 'Slow, steady continuous breaths — never hold your breath during the hold.',
    activations: [
      { muscleId: 'obliques', label: 'Obliques (Anti-Lateral Flexion)', role: 'primary', percentEstimate: 44 },
      { muscleId: 'gluteus-medius', label: 'Gluteus Medius (Lateral Hip)', role: 'secondary', percentEstimate: 24 },
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Brace)', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'lateral-deltoid', label: 'Side Deltoid (Support)', role: 'stabilizer', percentEstimate: 10 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Stabilize)', role: 'stabilizer', percentEstimate: 6 },
    ],
    vectorFrames: [
      {
        id: 'sideplank-1',
        phaseLabel: '1. Side Setup',
        cueCaption: 'Elbow stacked directly under shoulder, legs extended with feet stacked or staggered.',
        svgComponentKey: 'sideplank-setup',
      },
      {
        id: 'sideplank-2',
        phaseLabel: '2. Straight Hold',
        cueCaption: 'Lift hips into a rigid straight head-to-ankle line with top arm stacked straight up.',
        svgComponentKey: 'sideplank-hold',
      },
      {
        id: 'sideplank-3',
        phaseLabel: '3. Breath & Reset',
        cueCaption: 'Keep hips square and high for 20–40s per side; lower softly as soon as hips sag.',
        svgComponentKey: 'sideplank-cue',
      },
    ],
    anatomyImage: {
      src: '/illustrations/side-plank.webp',
      alt: 'Medical-textbook style anatomical illustration of a forearm side plank highlighting primary obliques in red, secondary gluteus medius and rectus abdominis in orange, and stabilizing side and front deltoids in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-facing low side view • full isometric hold',
    },
    formGuide: {
      summary:
        'A spine-sparing anti-lateral-flexion core hold strengthening the obliques, deep quadratus lumborum (QL), gluteus medius, and shoulder stabilizers without side-bending stress.',
      steps: [
        {
          title: 'Set elbow directly under shoulder',
          instruction:
            'Lie on your side on a mat with your legs extended straight out and feet stacked (or staggered top foot forward for easier balance). Place your bottom forearm flat pointing forward with your elbow directly below your shoulder joint.',
        },
        {
          title: 'Brace core & glutes',
          instruction:
            'Pull your lower ribs gently inward, tighten your glutes, and push your bottom forearm down into the mat so your shoulder stays tall and packed rather than sagging toward your ear.',
        },
        {
          title: 'Lift hips into one straight line',
          instruction:
            'Exhale and drive through your forearm and the outside edge of your bottom foot to elevate your hips until ears, shoulders, hips, knees, and ankles form a crisp straight diagonal line. Rest your top hand on your hip or reach it straight up.',
        },
        {
          title: 'Hold steady & match sides',
          instruction:
            'Look straight ahead with a neutral neck and take slow, steady breaths throughout the hold. Lower softly to the mat before form deteriorates, then perform the exact same duration on the opposite side.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Straight ear–shoulder–hip–ankle line viewed from both front and overhead.' },
        { category: 'Stance', cue: 'Feet stacked vertically (or heel-to-toe staggered for added lateral balance).' },
        { category: 'Bracing', cue: 'Glutes squeezed slightly forward so hips never hinge backward into a V.' },
        { category: 'Breathing', cue: 'Calm rhythmic breathing — exhale steadily rather than clamping your breath.' },
        { category: 'ROM', cue: 'Stop each set cleanly when hips begin drifting downward or shoulders roll forward.' },
      ],
      commonMistakes: [
        {
          mistake: 'Dropping hips down toward the mat',
          whyItMatters: 'Removes oblique and lateral-hip tension while loading the passive shoulder joint.',
          fix: 'End the set earlier (e.g. 20s) or bend knees into a modified kneeling side plank.',
        },
        {
          mistake: 'Rolling the top hip or chest forward',
          whyItMatters: 'Takes load off the side-trunk obliques and shifts into a twisted front plank.',
          fix: 'Stack shoulders and hips directly one atop the other like standing between two panes of glass.',
        },
        {
          mistake: 'Placing the support elbow too far away from the ribs',
          whyItMatters: 'Creates awkward leverage and shoulder irritation.',
          fix: 'Verify the elbow sits perpendicularly straight beneath your shoulder crease.',
        },
      ],
      safetyNotes: [
        'Use a folded towel or thicker mat under the bottom elbow and outer ankle for joint comfort.',
        'Start with your weaker side first and match that exact clean hold duration on your stronger side.',
      ],
      easierVariant: 'Modified Knee Side Plank (knees bent 90° anchored on mat) or Staggered-Foot Side Plank',
      harderVariant: 'Star Side Plank (top leg abducted upward) or Side Plank with Controlled Hip Dip',
    },
    relatedSlugs: ['plank', 'dead-bug', 'bird-dog'],
    sources: [
      {
        title: 'Healthline — Side Plank: How-to, Benefits, Variations, Safety Tips',
        url: 'https://www.healthline.com/health/side-plank',
      },
      {
        title: 'Ekstrom et al. (PubMed) — EMG Analysis of Core Trunk, Hip, and Thigh Muscles During 9 Rehabilitation Exercises',
        url: 'https://pubmed.ncbi.nlm.nih.gov/18560185/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'hanging-knee-raise',
    name: 'Hanging Knee Raise',
    altNames: ['Bar Hanging Knee Raise', 'Hanging Knee Tuck'],
    category: 'strength',
    primaryMuscle: 'hip-flexors',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'pull',
    grip: 'Overhand (pronated) shoulder-width grip, thumbs wrapped',
    starterPrescription: '3 × 8–12 slow reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale lifting knees and tucking pelvis upward; inhale lowering steadily to hang.',
    activations: [
      { muscleId: 'hip-flexors', label: 'Hip Flexors (Iliopsoas)', role: 'primary', percentEstimate: 42 },
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Pelvic Tuck)', role: 'secondary', percentEstimate: 26 },
      { muscleId: 'obliques', label: 'Obliques (Anti-Swing)', role: 'secondary', percentEstimate: 12 },
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors (Grip)', role: 'stabilizer', percentEstimate: 12 },
      { muscleId: 'lats', label: 'Lats (Shoulder Stability)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'kneeraise-1',
        phaseLabel: '1. Active Hang',
        cueCaption: 'Arms straight overhand, shoulders gently packed down, legs still directly beneath hips.',
        svgComponentKey: 'kneeraise-hang',
      },
      {
        id: 'kneeraise-2',
        phaseLabel: '2. Raise & Tuck',
        cueCaption: 'Draw knees smoothly past hip height and curl pelvis slightly under; hold 1s cleanly.',
        svgComponentKey: 'kneeraise-top',
      },
      {
        id: 'kneeraise-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Extend hips steadily over 3 seconds back to dead-still vertical hang with zero swing.',
        svgComponentKey: 'kneeraise-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/hanging-knee-raise.webp',
      alt: 'Medical-textbook style anatomical illustration of a hanging knee raise from side three-quarter view highlighting primary hip flexors in red, secondary rectus abdominis and obliques in orange, and stabilizing wrist flexors and lats in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 / side hanging view • top pelvic tuck',
    },
    formGuide: {
      summary:
        'A vertical hanging drill pairing hip-flexor strength with lower-abdominal pelvic-tuck control while challenging grip endurance and anti-swing stability.',
      steps: [
        {
          title: 'Set a quiet active hang',
          instruction:
            'Step cleanly to grip a pull-up bar overhand about shoulder-width apart with thumbs wrapped securely. Settle straight down with arms extended, legs together, and shoulders gently packed down away from your ears so your torso hangs dead still.',
        },
        {
          title: 'Initiate from hips with zero swing',
          instruction:
            'Before lifting, lightly squeeze your abs to minimize lower-back arching. Keep your upper body quiet as you exhale and flex both hips smoothly, drawing knees up toward your chest.',
        },
        {
          title: 'Add a controlled pelvic tuck at top',
          instruction:
            'Once thighs pass parallel (90°), gently curl your tailbone forward and upward toward your ribs to actively recruit the rectus abdominis alongside the hip flexors. Pause cleanly for 1 full second.',
        },
        {
          title: 'Lower smoothly to a dead stop',
          instruction:
            'Inhale and uncurl your pelvis before lowering legs steadily over 3 seconds back to straight hang. Pause 1 beat to kill any pendulum swing before starting the next repetition.',
        },
      ],
      properFormChecklist: [
        { category: 'Grip', cue: 'Full overhand grip (or lifting straps if forearms fatigue ahead of hips/core).' },
        { category: 'Alignment', cue: 'Upper back and head stay tall and stacked beneath the bar without swinging back.' },
        { category: 'Bracing', cue: 'Abs lightly braced at bottom so the lumbar spine never snaps into an arch.' },
        { category: 'Breathing', cue: 'Full exhale raising knees and tucking pelvis; slow inhale extending downward.' },
        { category: 'ROM', cue: 'Controlled hang at bottom; knees rise above hip height with a subtle pelvic curl.' },
      ],
      commonMistakes: [
        {
          mistake: 'Swinging legs forward and backward for momentum',
          whyItMatters: 'Lets momentum do the lifting and reduces both hip-flexor and abdominal work.',
          fix: 'Pause 1 full second motionless at the bottom of every rep.',
        },
        {
          mistake: 'Skipping the pelvic tuck and only bobbing knees partway',
          whyItMatters: 'Limits the drill almost exclusively to short-range hip flexion with minimal ab demand.',
          fix: 'Curl the belt buckle gently upward toward the bottom of your ribcage at the top.',
        },
        {
          mistake: 'Arching the lower back aggressively as legs descend',
          whyItMatters: 'Increases shear pull from the iliopsoas onto the lumbar spine.',
          fix: 'Lower legs slowly over 3 seconds and stop extending if lower-back tension spikes.',
        },
      ],
      safetyNotes: [
        'Use a Captain’s Chair with back support or lifting straps if weak grip or lower-back sensitivity limits strict bar form.',
        'Avoid dropping abruptly off the bottom — lower feet calmly onto a box/floor step.',
      ],
      easierVariant: 'Captain’s Chair Knee Raise (supported back) or Supine Dead Bug',
      harderVariant: 'Hanging Straight-Leg Raise or Toes-to-Bar with strict pause at bottom',
    },
    relatedSlugs: ['dead-bug', 'dead-hang', 'plank'],
    sources: [
      {
        title: 'WeightTraining.Guide — Hanging Leg Raise Exercise Instructions',
        url: 'https://weighttraining.guide/exercises/hanging-leg-raise/',
      },
      {
        title: 'McGill et al. (PubMed) — Muscle Activity and Spine Load During Anterior Chain Exercises Including the Hanging Leg Raise',
        url: 'https://pubmed.ncbi.nlm.nih.gov/25111163/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'mountain-climbers',
    name: 'Mountain Climbers',
    altNames: ['Running Plank', 'Alternating Knee-Drive Plank'],
    category: 'cardio',
    timingMode: 'interval',
    intervalProfile: { workSeconds: 30, restSeconds: 15, roundsLabel: '3–4 rounds' },
    primaryMuscle: 'core',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'isometric',
    grip: 'Palms flat on floor, wrists stacked under shoulders, fingers spread',
    starterPrescription: '3–4 × 30 sec work / 15 sec rest',
    tempo: { eccentric: 1, bottomPause: 0, concentric: 1, topPause: 0 },
    breathing: 'Rhythmic steady breaths matching alternating knee drives — never hold your breath.',
    activations: [
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Core Brace)', role: 'primary', percentEstimate: 34 },
      { muscleId: 'obliques', label: 'Obliques (Anti-Rotation)', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'hip-flexors', label: 'Hip Flexors (Knee Drive)', role: 'secondary', percentEstimate: 22 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Plank Support)', role: 'stabilizer', percentEstimate: 16 },
      { muscleId: 'quads', label: 'Quads (Return Extension)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'mclimber-1',
        phaseLabel: '1. High Plank Base',
        cueCaption: 'Wrists stacked under shoulders, abs and glutes braced, straight level plank line.',
        svgComponentKey: 'mclimber-plank',
      },
      {
        id: 'mclimber-2',
        phaseLabel: '2. Drive Knee Forward',
        cueCaption: 'Pull one knee briskly toward chest while keeping hips level and upper spine quiet.',
        svgComponentKey: 'mclimber-drive',
      },
      {
        id: 'mclimber-3',
        phaseLabel: '3. Alternating Switch',
        cueCaption: 'Glide legs smoothly in an alternating rhythm with steady breathing and no hip bounce.',
        svgComponentKey: 'mclimber-switch',
      },
    ],
    anatomyImage: {
      src: '/illustrations/mountain-climbers.webp',
      alt: 'Medical-textbook style anatomical illustration of mountain climbers in a high plank highlighting primary abs in red, obliques and hip flexors in orange, and shoulders and quads in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 low side view • mid-knee drive',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A dynamic bodyweight conditioning drill that spikes heart rate while challenging your abs, obliques, hip flexors, and shoulders to hold a rock-steady high plank.',
      steps: [
        {
          title: 'Build a stacked high-plank base',
          instruction:
            'Place palms flat slightly wider than shoulder-width directly beneath your shoulders with fingers spread wide. Step feet back hip-width onto the balls of your feet and lock a straight head-to-heel line.',
        },
        {
          title: 'Brace hips level',
          instruction:
            'Press gently into the floor to broaden your upper back, knit lower ribs down, and brace your midsection so your hips stay level without sagging low or piking toward the ceiling.',
        },
        {
          title: 'Drive one knee toward the chest',
          instruction:
            'Lift one foot cleanly off the mat and pull that knee forward straight beneath your torso toward your chest, keeping the toes hovering quietly rather than stomping heavily forward.',
        },
        {
          title: 'Switch smoothly with rhythmic breath',
          instruction:
            'Send the driven leg straight back to the plank while pulling the opposite knee forward at a controlled pace you can hold cleanly for the entire 30-second interval.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Shoulders stay directly over wrists — avoid drifting backward into downward dog.' },
        { category: 'Grip', cue: 'Spread fingers and press through knuckle bases to distribute wrist load evenly.' },
        { category: 'Bracing', cue: 'Keep pelvis quiet and level so energy powers the legs instead of bouncing up and down.' },
        { category: 'Breathing', cue: 'Quick, steady rhythmic exhales keep oxygen flowing through fast intervals.' },
        { category: 'ROM', cue: 'Drive knee smoothly under hips/chest without rounding the lower back aggressively.' },
      ],
      commonMistakes: [
        {
          mistake: 'Piking hips high into a triangle',
          whyItMatters: 'Unloads the core and pushes shoulders backward off the wrists.',
          fix: 'Drop hips down to match shoulder-to-heel height and slow your pace slightly.',
        },
        {
          mistake: 'Bouncing wildly for maximum speed',
          whyItMatters: 'Trades plank stability for sloppy momentum and noisy landings.',
          fix: 'Master smooth silent foot switches first before picking up cardio tempo.',
        },
        {
          mistake: 'Hands sliding forward ahead of shoulders',
          whyItMatters: 'Reduces leverage and irritates shoulders and wrists.',
          fix: 'Check gaze just ahead of fingertips and keep chest stacked directly above thumbs.',
        },
      ],
      safetyNotes: [
        'Use push-up handles or an elevated bench if flat wrist extension causes discomfort.',
        'Slow the tempo into deliberate march steps anytime form begins to sag inside an interval.',
      ],
      easierVariant: 'Incline Mountain Climbers (hands on sturdy bench) or Slow-March Mountain Climbers',
      harderVariant: 'Cross-Body Mountain Climbers (knee toward opposite elbow) or 45-second intervals',
    },
    relatedSlugs: ['plank', 'jumping-jacks', 'push-up'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Mountain Climbers',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/258/mountain-climbers/',
      },
      {
        title: 'Healthline — What Do Mountain Climbers Work?',
        url: 'https://www.healthline.com/health/fitness/what-do-mountain-climbers-work',
      },
    ],
    reviewedAt: '2026-12-30',
  },
];
