import type { Exercise } from '../../types/exercise';

export const LEGS_EXERCISES: Exercise[] = [
  {
    slug: 'barbell-back-squat',
    name: 'Barbell Back Squat',
    altNames: ['High-Bar Back Squat', 'Back Squat'],
    category: 'strength',
    primaryMuscle: 'quads',
    bodyViews: ['front', 'back'],
    equipment: 'barbell',
    difficulty: 'intermediate',
    mechanic: 'compound',
    force: 'squat',
    grip: 'Overhand, wrists straight, bar snug across upper traps',
    starterPrescription: '3 × 5–8 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Deep belly breath & 360° core brace before descending; exhale after passing the sticking point.',
    activations: [
      { muscleId: 'vastus-lateralis', label: 'Outer Quad (Vastus Lateralis)', role: 'primary', percentEstimate: 16 },
      { muscleId: 'vastus-medialis', label: 'Inner Quad / VMO (Vastus Medialis)', role: 'primary', percentEstimate: 16 },
      { muscleId: 'rectus-femoris', label: 'Rectus Femoris', role: 'primary', percentEstimate: 14 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'secondary', percentEstimate: 28 },
      { muscleId: 'lower-back', label: 'Lower Back (Brace)', role: 'stabilizer', percentEstimate: 14 },
      { muscleId: 'abs', label: 'Abs (360° Brace)', role: 'stabilizer', percentEstimate: 12 },
    ],
    vectorFrames: [
      {
        id: 'squat-1',
        phaseLabel: '1. Setup & Brace',
        cueCaption: 'Bar snug on upper traps over midfoot, shoulder-width stance (~15–30° toe-out), 360° brace.',
        svgComponentKey: 'squat-setup',
      },
      {
        id: 'squat-2',
        phaseLabel: '2. Bottom Depth',
        cueCaption: 'Hips & knees bend together until hip crease nears knee level; heels flat, bar over midfoot.',
        svgComponentKey: 'squat-bottom',
      },
      {
        id: 'squat-3',
        phaseLabel: '3. Drive Up',
        cueCaption: 'Push floor away evenly through tripod foot; hips and chest rise together to lockout.',
        svgComponentKey: 'squat-drive',
      },
    ],
    anatomyImage: {
      src: '/illustrations/barbell-back-squat.webp',
      alt: 'Medical-textbook style anatomical illustration of a barbell back squat highlighting primary quadriceps in red, secondary glutes in orange, and stabilizing core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 view • parallel depth',
    },
    formGuide: {
      summary:
        'A flagship compound lower-body lift building strength across the quads, glutes, lower back, and core while teaching balanced midfoot force transfer.',
      steps: [
        {
          title: 'Create an upper-back shelf & unrack',
          instruction:
            'Step beneath the barbell and rest it snugly across your upper traps (never directly on the neck bone). Pull elbows slightly down and back to lock your upper back tight, stand tall, and take a clean 2–3 step walkout.',
        },
        {
          title: 'Set tripod feet & take a 360° brace',
          instruction:
            'Stand roughly shoulder-width apart with toes turned out 10–30° to suit your hip anatomy. Anchor heel, big toe, and little toe flat to the floor, take a deep belly breath, and brace your midsection 360° around your spine.',
        },
        {
          title: 'Descend by bending hips & knees together',
          instruction:
            'Lower smoothly between your hips as knees track cleanly over your toes. Keep the barbell balanced straight over midfoot and descend until the hip crease reaches top-of-knee height (or your deepest pain-free neutral-spine depth).',
        },
        {
          title: 'Drive the floor away & rise together',
          instruction:
            'Push firmly through your whole foot while leading your upper back straight up into the bar so hips and shoulders rise at the same rate. Exhale steadily past the hardest midpoint, stand tall, and reset your breath.',
        },
      ],
      properFormChecklist: [
        { category: 'Stance', cue: 'Tripod foot pressure (heel, ball of big toe, ball of pinky toe) stays glued down.' },
        { category: 'Alignment', cue: 'Knees track smoothly in line with toes — avoid inward valgus collapse.' },
        { category: 'Bracing', cue: 'Keep your chest proud and 360° diaphragmatic brace locked through the bottom turnaround.' },
        { category: 'Breathing', cue: 'Inhale deeply into the abdomen at the top; exhale steadily after passing the sticking point.' },
        { category: 'ROM', cue: 'Aim for hip crease reaching top-of-knee level without painful lower-back tucking.' },
      ],
      commonMistakes: [
        {
          mistake: 'Knees caving inward on the way up',
          whyItMatters: 'Reduces glute leverage and adds inward shear stress to the knee joint.',
          fix: 'Lighten the load slightly and cue "spread the floor apart with your feet."',
        },
        {
          mistake: 'Heels lifting at the bottom',
          whyItMatters: 'Shifts balance forward onto the toes and pushes the bar off midfoot.',
          fix: 'Train ankle dorsiflexion or use lifting shoes / small heel-elevation plates.',
        },
        {
          mistake: 'Hips shooting up faster than the chest',
          whyItMatters: 'Turns the ascent into a bent-over good-morning that overloads the lower back.',
          fix: 'Keep upper back locked and cue driving your traps straight up into the bar.',
        },
      ],
      safetyNotes: [
        'Always squat inside a rack with safety pins/straps set 1–2 inches below your bottom bar height.',
        'Master balance and depth with a Bodyweight or Goblet Squat before progressing barbell weight.',
      ],
      easierVariant: 'Dumbbell Goblet Squat or Bodyweight Box Squat',
      harderVariant: '2-Second Paused Back Squat at parallel depth',
    },
    relatedSlugs: ['standing-calf-raise', 'seated-calf-raise', 'dead-bug'],
    sources: [
      {
        title: 'Stronger By Science — How to Squat: The Definitive Guide',
        url: 'https://www.strongerbyscience.com/how-to-squat/',
      },
      {
        title: 'ExRx.net — Barbell Squat Exercise Guide',
        url: 'https://exrx.net/WeightExercises/Quadriceps/BBSquat',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'standing-calf-raise',
    name: 'Standing Calf Raise',
    altNames: ['Bodyweight Calf Raise', 'Gastrocnemius Raise'],
    category: 'strength',
    primaryMuscle: 'gastrocnemius',
    bodyViews: ['front', 'back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'push',
    grip: 'Light fingertip balance on wall or rail',
    starterPrescription: '3 × 12–15 reps',
    tempo: { eccentric: 3, bottomPause: 2, concentric: 1, topPause: 1 },
    breathing: 'Exhale rising cleanly onto the balls of your feet; inhale lowering deep into the stretch.',
    activations: [
      { muscleId: 'gastrocnemius', label: 'Gastrocnemius', role: 'primary', percentEstimate: 90 },
      { muscleId: 'abs', label: 'Abs (Posture)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'standcalf-1',
        phaseLabel: '1. Deep Stretch',
        cueCaption: 'Balls of feet on step edge, knees straight (not locked harsh), heels lowered below step for 2s.',
        svgComponentKey: 'standcalf-stretch',
      },
      {
        id: 'standcalf-2',
        phaseLabel: '2. Peak Rise',
        cueCaption: 'Press tall through big-toe ball to maximum ankle height; pause 1 second squarely centered.',
        svgComponentKey: 'standcalf-top',
      },
      {
        id: 'standcalf-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Descend smoothly over 3 seconds without bouncing off the Achilles tendon at bottom.',
        svgComponentKey: 'standcalf-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/standing-calf-raise.webp',
      alt: 'Medical-textbook style anatomical illustration of a standing calf raise from rear view highlighting primary gastrocnemius calf muscles in red and posture stabilizers in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-3/4 standing view • peak rise',
    },
    formGuide: {
      summary:
        'A straight-knee ankle extension targeting the larger outer gastrocnemius calf muscle through a deep paused stretch and strong peak rise.',
      steps: [
        {
          title: 'Set the balls of your feet on a step',
          instruction:
            'Stand tall with the balls of both feet positioned securely on the edge of a sturdy step or platform, heels hanging freely off the back. Touch a wall or rail lightly with fingertips purely for balance.',
        },
        {
          title: 'Lower into a 2-second bottom stretch',
          instruction:
            'With knees straight (soft natural lock, never hyperextended backward), inhale and drop both heels smoothly below step level until you feel a strong, comfortable stretch across both calves. Pause for 2 full seconds.',
        },
        {
          title: 'Press straight up through the big toe',
          instruction:
            'Exhale and push firmly through the ball of each foot — especially the big-toe mound rather than rolling outward — rising as high as possible. Hold the peak squeeze for 1 second.',
        },
        {
          title: 'Lower smoothly and repeat',
          instruction:
            'Control the descent over 3 slow seconds back into the paused bottom stretch, eliminating any Achilles-tendon bouncing between reps.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Ankles travel straight up and down — avoid rolling onto the outer pinky-toe edges.' },
        { category: 'Stance', cue: 'Feet hip-width and roughly parallel; knees remain straight throughout the entire set.' },
        { category: 'Bracing', cue: 'Stand tall with hips level and ribs stacked — never use fingertips to pull yourself up.' },
        { category: 'Breathing', cue: 'Exhale rising tall; inhale slowly lowering into the 2-second stretch.' },
        { category: 'ROM', cue: 'Full bottom heel drop AND full high peak rise on every single rep.' },
      ],
      commonMistakes: [
        {
          mistake: 'Bouncing rapidly at the bottom',
          whyItMatters: 'Lets elastic Achilles tendon recoil do the work instead of the calf muscle.',
          fix: 'Pause quietly for 2 full seconds in the deep bottom stretch on every rep.',
        },
        {
          mistake: 'Rolling ankles outward on the way up',
          whyItMatters: 'Reduces big-toe drive and stresses the outer ankle ligaments.',
          fix: 'Focus on pushing straight down through the pad beneath your big toe and second toe.',
        },
        {
          mistake: 'Bending the knees to heave up',
          whyItMatters: 'Turns the straight-knee gastrocnemius exercise into momentum.',
          fix: 'Keep thighs quiet and straight throughout every rep.',
        },
      ],
      safetyNotes: [
        'Use a non-slip step edge and keep fingertips close to a sturdy wall or handrail for balance.',
        'If Achilles tendon soreness flares, limit bottom drop slightly to flat floor level temporarily.',
      ],
      easierVariant: 'Flat-floor Standing Calf Raise holding a wall lightly',
      harderVariant: 'Single-Leg Standing Calf Raise holding one dumbbell',
    },
    relatedSlugs: ['seated-calf-raise', 'barbell-back-squat', 'dead-bug'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Standing Calf Raises',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/73/standing-calf-raises-wall/',
      },
      {
        title: 'ExRx.net — Gastrocnemius / Standing Calf Directory',
        url: 'https://exrx.net/Lists/ExList/CalfWt#Gastrocnemius',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'seated-calf-raise',
    name: 'Seated Calf Raise',
    altNames: ['Machine Seated Calf Raise', 'Soleus Calf Raise'],
    category: 'strength',
    primaryMuscle: 'soleus',
    bodyViews: ['back'],
    equipment: 'machine',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'push',
    grip: 'Hands lightly stabilizing thigh pad handles',
    starterPrescription: '3 × 12–15 reps',
    tempo: { eccentric: 3, bottomPause: 2, concentric: 1, topPause: 1 },
    breathing: 'Exhale driving knee pads upward; inhale lowering into a 2-second bottom stretch.',
    activations: [
      { muscleId: 'soleus', label: 'Soleus', role: 'primary', percentEstimate: 94 },
      { muscleId: 'quads', label: 'Knee / Thigh Brace', role: 'stabilizer', percentEstimate: 6 },
    ],
    vectorFrames: [
      {
        id: 'seatcalf-1',
        phaseLabel: '1. Deep Stretch',
        cueCaption: 'Knees bent 90° under thigh pad, balls of feet on lip, heels dropped low for 2 seconds.',
        svgComponentKey: 'seatcalf-stretch',
      },
      {
        id: 'seatcalf-2',
        phaseLabel: '2. Peak Lift',
        cueCaption: 'Press through big-toe pads until ankles extend fully; pause 1 second at top.',
        svgComponentKey: 'seatcalf-top',
      },
      {
        id: 'seatcalf-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Control the lever downward over 3 seconds back into the paused stretched position.',
        svgComponentKey: 'seatcalf-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/seated-calf-raise.webp',
      alt: 'Medical-textbook style anatomical illustration of a seated calf raise machine from rear-side view highlighting primary lower soleus calf muscles in red, secondary upper calf in orange, and knee stabilizers in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Rear-side 3/4 seated view • peak lift',
    },
    formGuide: {
      summary:
        'A bent-knee calf machine isolation drill targeting the deep soleus muscle beneath the gastrocnemius for lower-leg thickness, endurance, and ankle stability.',
      steps: [
        {
          title: 'Adjust pad height & foot placement',
          instruction:
            'Sit upright on the machine with the balls of both feet resting firmly on the footrest lip, toes pointing straight ahead. Adjust the thigh pad snugly just above your knees (never directly on the kneecap) so knees sit near 90°.',
        },
        {
          title: 'Unrack & drop into bottom stretch',
          instruction:
            'Push up slightly to release the safety handle. Inhale and slowly lower your heels as far down as comfortably possible beneath the footplate, pausing quietly for 2 full seconds.',
        },
        {
          title: 'Drive pads tall through big toes',
          instruction:
            'Exhale and extend your ankles forcefully but smoothly to lift the pads as high as possible, driving through the inner ball of each foot. Squeeze for 1 full second at peak height.',
        },
        {
          title: 'Control descent & re-lock safety',
          instruction:
            'Lower over 3 slow seconds into the next stretch without bouncing. After the last rep, raise the heels slightly and swing the safety catch fully back in place before relaxing.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Pad rests squarely on the lower thighs just behind the kneecap — never pinching joints.' },
        { category: 'Stance', cue: 'Toes forward, ankles straight (no outer rolling at peak contraction).' },
        { category: 'Bracing', cue: 'Sit tall with neutral back; avoid using arms to lift the handle.' },
        { category: 'Breathing', cue: 'Exhale pressing pads upward; inhale controlling down to bottom stretch.' },
        { category: 'ROM', cue: 'Full deep 2-second bottom stretch + 1-second peak hold every rep.' },
      ],
      commonMistakes: [
        {
          mistake: 'Using heavy weight with tiny 2-inch bounces',
          whyItMatters: 'Completely skips the soleus stretch and loads the tendon unevenly.',
          fix: 'Cut the weight by 30% and hold a calm 2-second dead stop at the bottom.',
        },
        {
          mistake: 'Positioning pads too close to the shins or kneecaps',
          whyItMatters: 'Creates awkward leverage and painful knee compression.',
          fix: 'Slide feet/seat so the pads settle firmly across the distal thighs just above the knees.',
        },
        {
          mistake: 'Forgetting to re-engage the safety handle',
          whyItMatters: 'Drops weight abruptly onto cramped ankles at the end of a hard set.',
          fix: 'Visually confirm the safety bar rests solidly on the catch before stepping off.',
        },
      ],
      safetyNotes: [
        'Use a towel or pad sleeve if the thigh pads dig into the skin under moderate loads.',
        'Stand carefully after high-rep soleus sets to avoid tripping while calves are fatigued.',
      ],
      easierVariant: 'Seated Dumbbell Calf Raise (dumbbells resting on knees, feet on a low block)',
      harderVariant: 'Single-Leg Seated Calf Raise or 3-second bottom pause',
    },
    relatedSlugs: ['standing-calf-raise', 'barbell-back-squat', 'dead-bug'],
    sources: [
      {
        title: 'ExRx.net — Lever Seated Calf Raise (Soleus)',
        url: 'https://exrx.net/WeightExercises/Soleus/LVSeatedCalfRaise.html',
      },
      {
        title: 'WeightTraining.Guide — Seated Calf Raise Instructions',
        url: 'https://weighttraining.guide/exercises/seated-calf-raise/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'glute-bridge',
    name: 'Glute Bridge',
    altNames: ['Bodyweight Glute Bridge', 'Floor Hip Bridge'],
    category: 'strength',
    primaryMuscle: 'gluteus-maximus',
    bodyViews: ['back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'hinge',
    grip: 'Arms flat on floor beside hips for balance',
    starterPrescription: '3 × 12–15 reps',
    tempo: { eccentric: 2, bottomPause: 1, concentric: 1, topPause: 2 },
    breathing: 'Exhale driving hips up through heels; inhale lowering softly to mat.',
    activations: [
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'primary', percentEstimate: 64 },
      { muscleId: 'hamstrings', label: 'Hamstrings', role: 'secondary', percentEstimate: 22 },
      { muscleId: 'abs', label: 'Abs (Ribs Down)', role: 'stabilizer', percentEstimate: 14 },
    ],
    vectorFrames: [
      {
        id: 'bridge-1',
        phaseLabel: '1. Floor Setup',
        cueCaption: 'Lie supine, knees bent with heels ~6–8 in from glutes, shins vertical at top height.',
        svgComponentKey: 'bridge-setup',
      },
      {
        id: 'bridge-2',
        phaseLabel: '2. Squeeze Top',
        cueCaption: 'Drive through heels, squeeze glutes hard to straight knee–hip–shoulder line; pause 2s.',
        svgComponentKey: 'bridge-lift',
      },
      {
        id: 'bridge-3',
        phaseLabel: '3. Smooth Lower',
        cueCaption: 'Lower hips evenly back to mat over 2s keeping ribs down — avoid arching lower back.',
        svgComponentKey: 'bridge-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/glute-bridge.webp',
      alt: 'Medical-textbook style anatomical illustration of the floor glute bridge highlighting primary glutes in red, secondary hamstrings in orange, and stabilizing core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Low side-3/4 view • peak hip bridge',
    },
    formGuide: {
      summary:
        'An accessible floor hip-extension drill that teaches crisp glute contraction and posterior pelvic control without arching the lower back.',
      steps: [
        {
          title: 'Set heels beneath knees',
          instruction:
            'Lie flat on your back on a mat with arms resting comfortably by your sides (palms down). Bend your knees and plant feet hip-width apart so shins sit roughly vertical when hips lift.',
        },
        {
          title: 'Brace ribs down gently',
          instruction:
            'Take a calm breath and draw your lower ribs softly downward so your lower back rests gently neutral against the mat before lifting.',
        },
        {
          title: 'Drive through heels & lock glutes',
          instruction:
            'Exhale and push evenly through your heels and midfoot to lift your hips until knees, hips, and shoulders form one straight diagonal line. Squeeze your glutes firmly for 2 full seconds.',
        },
        {
          title: 'Lower smoothly under control',
          instruction:
            'Inhale and lower hips steadily over 2 seconds back to lightly touch the mat before beginning the next controlled rep.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Straight knee–hip–shoulder line at top — avoid flaring ribs upward into a low-back arch.' },
        { category: 'Stance', cue: 'Feet flat hip-width; shins vertical at top (walk feet slightly closer if hamstrings cramp).' },
        { category: 'Bracing', cue: 'Light abdominal brace keeps hip extension coming from the glutes rather than the spine.' },
        { category: 'Breathing', cue: 'Exhale rising; inhale lowering slowly.' },
        { category: 'ROM', cue: 'Pause 2 full seconds at peak hip lockout squeezing glutes hard.' },
      ],
      commonMistakes: [
        {
          mistake: 'Pushing hips too high by arching the lower back',
          whyItMatters: 'Shifts pressure straight into lumbar joints instead of finishing the glutes.',
          fix: 'Stop once torso and thighs align; tuck the tailbone very slightly at the top.',
        },
        {
          mistake: 'Hamstrings cramping before glutes fatigue',
          whyItMatters: 'Happens when feet sit too far forward away from the hips.',
          fix: 'Slide heels ~2–3 inches closer to your glutes and drive straight through the heels.',
        },
        {
          mistake: 'Knees collapsing inward during ascent',
          whyItMatters: 'Reduces gluteus medius stabilization.',
          fix: 'Keep knees tracking directly over your second toes.',
        },
      ],
      safetyNotes: [
        'One of the safest starting glute drills for beginners and anyone easing back from lower-back stiffness.',
        'Avoid pushing weight onto the neck — shoulder blades stay anchored firmly on the floor.',
      ],
      easierVariant: 'Shorter 1-second hold Glute Bridge with feet comfortably flat',
      harderVariant: 'Single-Leg Glute Bridge or Dumbbell/Barbell Hip Thrust',
    },
    relatedSlugs: ['barbell-hip-thrust', 'bird-dog', 'dumbbell-romanian-deadlift'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Glute Bridge',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/49/glute-bridge/',
      },
      {
        title: 'NASM Exercise Library — Floor Bridge',
        url: 'https://www.nasm.org/exercise-library/floor-bridge',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'barbell-hip-thrust',
    name: 'Barbell Hip Thrust',
    altNames: ['Bench Hip Thrust', 'Loaded Hip Thrust'],
    category: 'strength',
    primaryMuscle: 'gluteus-maximus',
    bodyViews: ['back'],
    equipment: 'barbell',
    difficulty: 'intermediate',
    mechanic: 'compound',
    force: 'hinge',
    grip: 'Hands steadying padded bar across hip crease',
    starterPrescription: '3 × 8–12 reps',
    tempo: { eccentric: 2, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Inhale lowering hips; exhale locking glutes tall at the top.',
    activations: [
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'primary', percentEstimate: 70 },
      { muscleId: 'hamstrings', label: 'Hamstrings', role: 'secondary', percentEstimate: 15 },
      { muscleId: 'quads', label: 'Quads (Shin Brace)', role: 'secondary', percentEstimate: 10 },
      { muscleId: 'abs', label: 'Abs (Neutral Ribs)', role: 'stabilizer', percentEstimate: 5 },
    ],
    vectorFrames: [
      {
        id: 'hipthrust-1',
        phaseLabel: '1. Bench Setup',
        cueCaption: 'Lower shoulder blades anchored on sturdy bench edge, padded bar across hips, shins set.',
        svgComponentKey: 'hipthrust-setup',
      },
      {
        id: 'hipthrust-2',
        phaseLabel: '2. Top Lockout',
        cueCaption: 'Drive through heels to horizontal torso & vertical shins (~90° knees); chin tucked forward.',
        svgComponentKey: 'hipthrust-top',
      },
      {
        id: 'hipthrust-3',
        phaseLabel: '3. Hinge Lower',
        cueCaption: 'Hinge upper back & torso together as one rigid plank over 2s; keep glutes engaged.',
        svgComponentKey: 'hipthrust-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/barbell-hip-thrust.webp',
      alt: 'Medical-textbook style anatomical illustration of the barbell hip thrust highlighting primary glutes in red, secondary hamstrings and quads in orange, and stabilizing core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 bench view • top lockout',
    },
    formGuide: {
      summary:
        'A bench-supported loaded hip hinge maximizing peak glute contraction at horizontal lockout while keeping the lower back completely protected.',
      steps: [
        {
          title: 'Anchor upper back & pad the bar',
          instruction:
            'Sit on the floor with a sturdy bench (pushed against a wall or weighted rack so it cannot slide) positioned right behind you. Wrap a thick pad around the barbell, roll it over your hip crease, and rest the lower edge of your shoulder blades across the bench.',
        },
        {
          title: 'Set feet for vertical shins at top',
          instruction:
            'Plant feet flat shoulder-width apart (toes angled slightly outward ~10–20°). Slide heels in or out so your shins stand roughly vertical (90° knee bend) when your hips reach full top lockout.',
        },
        {
          title: 'Drive hips up with chin tucked',
          instruction:
            'Keep eyes looking forward toward your knees (do not throw your head back onto the bench). Exhale and drive powerfully through your heels until torso and thighs form a flat tabletop line, holding a crisp 1-second glute squeeze.',
        },
        {
          title: 'Hinge smoothly down as one unit',
          instruction:
            'Inhale and lower hips steadily over 2 seconds — pivoting smoothly across the bench edge with ribs and pelvis moving together — pause lightly, and drive up again.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Shins stand vertical at lockout; chin remains softly tucked gazing forward.' },
        { category: 'Stance', cue: 'Tripod foot flat on floor; knees track cleanly over toes without caving inward.' },
        { category: 'Bracing', cue: 'Ribs stay gently down and torso moves as one rigid plank (no lower-back snapping).' },
        { category: 'Breathing', cue: 'Exhale driving up; inhale controlling hips downward.' },
        { category: 'ROM', cue: 'Full horizontal hip lockout with 1-second peak glute squeeze every rep.' },
      ],
      commonMistakes: [
        {
          mistake: 'Head/neck craning backward onto the bench',
          whyItMatters: 'Encourages rib flare and lower-back hyperextension at the top.',
          fix: 'Keep chin softly tucked and look straight ahead at your thighs/knees.',
        },
        {
          mistake: 'Feet positioned too close or too far away',
          whyItMatters: 'Too close biases quads; too far biases hamstrings/cramping.',
          fix: 'Adjust stance until shins hit straight 90° vertical at top lockout.',
        },
        {
          mistake: 'Using an unanchored bench that slides backward',
          whyItMatters: 'Safety hazard under loaded barbell reps.',
          fix: 'Always wedge the bench firmly against a wall, rack frame, or heavy plates.',
        },
      ],
      safetyNotes: [
        'Use a thick barbell foam pad or folded mat across the hip crease to avoid bruising.',
        'Start light or with a single dumbbell across your hips while dialing in bench height and foot spacing.',
      ],
      easierVariant: 'Bodyweight Glute Bridge or Dumbbell Hip Thrust',
      harderVariant: '2-Second Top-Pause Hip Thrust or B-Stance (single-leg bias) Hip Thrust',
    },
    relatedSlugs: ['glute-bridge', 'dumbbell-romanian-deadlift', 'barbell-back-squat'],
    sources: [
      {
        title: 'BarBend — Hip Thrust Exercise Guide',
        url: 'https://barbend.com/hip-thrust-exercise-guide/',
      },
      {
        title: 'WeightTraining.Guide — Barbell Hip Thrust Instructions',
        url: 'https://weighttraining.guide/exercises/barbell-hip-thrust/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'dumbbell-reverse-lunge',
    name: 'Dumbbell Reverse Lunge',
    altNames: ['Dumbbell Rear Lunge', 'Step-Back Lunge'],
    category: 'strength',
    primaryMuscle: 'quads',
    bodyViews: ['front', 'back'],
    equipment: 'dumbbells',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'squat',
    grip: 'Neutral grip at sides, arms hanging relaxed',
    starterPrescription: '3 × 8–10 reps / leg',
    tempo: { eccentric: 2, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Inhale stepping back and lowering; exhale driving tall through the front foot.',
    activations: [
      { muscleId: 'vastus-lateralis', label: 'Outer Quad (Vastus Lateralis)', role: 'primary', percentEstimate: 17 },
      { muscleId: 'vastus-medialis', label: 'Inner Quad / VMO (Vastus Medialis)', role: 'primary', percentEstimate: 17 },
      { muscleId: 'rectus-femoris', label: 'Rectus Femoris', role: 'primary', percentEstimate: 14 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'secondary', percentEstimate: 26 },
      { muscleId: 'gluteus-medius', label: 'Gluteus Medius', role: 'secondary', percentEstimate: 8 },
      { muscleId: 'hamstrings', label: 'Hamstrings', role: 'secondary', percentEstimate: 10 },
      { muscleId: 'abs', label: 'Abs (Balance)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'revlunge-1',
        phaseLabel: '1. Tall Start',
        cueCaption: 'Feet hip-width on railroad tracks (not tightrope), dumbbells hanging quietly at sides.',
        svgComponentKey: 'revlunge-setup',
      },
      {
        id: 'revlunge-2',
        phaseLabel: '2. Step Back',
        cueCaption: 'Lower back knee softly toward floor (~90°/90° bends), front heel flat, slight ~10° forward lean.',
        svgComponentKey: 'revlunge-bottom',
      },
      {
        id: 'revlunge-3',
        phaseLabel: '3. Drive Up',
        cueCaption: 'Push cleanly through the front mid-foot & heel to stand tall back to the start position.',
        svgComponentKey: 'revlunge-drive',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-reverse-lunge.webp',
      alt: 'Medical-textbook style anatomical illustration of the dumbbell reverse lunge highlighting primary lead quads in red, secondary glutes and hamstrings in orange, and stabilizing core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 view • bottom lunge position',
    },
    formGuide: {
      summary:
        'A knee-friendly unilateral squat stepping backward to build balanced quad and glute strength while challenging hip stability on each leg.',
      steps: [
        {
          title: 'Stand tall on railroad tracks',
          instruction:
            'Hold dumbbells neutrally at your sides with shoulders relaxed down. Stand feet roughly hip-width apart — imagine standing on parallel railroad tracks rather than a narrow tightrope for better balance.',
        },
        {
          title: 'Step smoothly straight back',
          instruction:
            'Inhale and take a measured step straight backward onto the ball of your trailing foot, keeping hips level and squared straight ahead.',
        },
        {
          title: 'Lower until both knees sit near 90°',
          instruction:
            'Lower straight down with control until your back knee hovers ~1 inch above the floor (never slamming hard). Allow a light natural ~10° torso lean while keeping your entire front foot glued flat.',
        },
        {
          title: 'Drive through the front leg to stand',
          instruction:
            'Exhale and push firmly through the front heel and mid-foot (avoid launching lazily off the back toes) to return smoothly to standing. Alternate sides or complete all reps per leg.',
        },
      ],
      properFormChecklist: [
        { category: 'Stance', cue: 'Step straight back hip-width ("railroad tracks") — never directly behind the front heel.' },
        { category: 'Alignment', cue: 'Front knee tracks cleanly over toes; torso remains tall with neutral spine.' },
        { category: 'Bracing', cue: 'Light core tension keeps hips level side-to-side with zero leaning.' },
        { category: 'Breathing', cue: 'Inhale lowering into the step-back; exhale driving up.' },
        { category: 'ROM', cue: 'Control back knee gently to ~1 inch above mat with front heel grounded flat.' },
      ],
      commonMistakes: [
        {
          mistake: 'Stepping directly behind the lead foot ("tightrope")',
          whyItMatters: 'Destroys balance and wobbles the front knee.',
          fix: 'Keep feet separated hip-width wide throughout the entire step back.',
        },
        {
          mistake: 'Banging the back knee hard into the floor',
          whyItMatters: 'Risks kneecap bruising and loses eccentric quad tension.',
          fix: 'Stop quietly ~1 inch above the floor (or tap softly onto a foam mat).',
        },
        {
          mistake: 'Front heel lifting off the ground',
          whyItMatters: 'Step is too short and shifts excessive shear force to the front kneecap.',
          fix: 'Take a slightly longer step backward so the front shin remains balanced.',
        },
      ],
      safetyNotes: [
        'Easier on sensitive knees than forward lunges because the front shin stays steadier during deceleration.',
        'Start with bodyweight holding onto a rack/chair lightly if balance feels shaky.',
      ],
      easierVariant: 'Bodyweight Reverse Lunge with fingertip balance support',
      harderVariant: 'Front-Foot-Elevated Deficit Reverse Lunge or Bulgarian Split Squat',
    },
    relatedSlugs: ['barbell-back-squat', 'barbell-hip-thrust', 'dumbbell-romanian-deadlift'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Reverse Lunge',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/319/reverse-lunge/',
      },
      {
        title: 'WeightTraining.Guide — Dumbbell Rear Lunge Guide',
        url: 'https://weighttraining.guide/exercises/dumbbell-rear-lunge-exercise-instructions-and-video/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'dumbbell-romanian-deadlift',
    name: 'Dumbbell Romanian Deadlift',
    altNames: ['Dumbbell RDL', 'DB Hip Hinge'],
    category: 'strength',
    primaryMuscle: 'hamstrings',
    bodyViews: ['back'],
    equipment: 'dumbbells',
    difficulty: 'intermediate',
    mechanic: 'compound',
    force: 'hinge',
    grip: 'Overhand/neutral close against front/side thighs',
    starterPrescription: '3 × 8–12 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Deep breath & brace before hinging; exhale standing tall through hips.',
    activations: [
      { muscleId: 'biceps-femoris', label: 'Outer Hamstring (Biceps Femoris)', role: 'primary', percentEstimate: 26 },
      { muscleId: 'semitendinosus-semimembranosus', label: 'Inner Hamstrings (Semitendinosus & Semimembranosus)', role: 'primary', percentEstimate: 26 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'secondary', percentEstimate: 28 },
      { muscleId: 'lower-back', label: 'Lower Back (Isometric)', role: 'stabilizer', percentEstimate: 14 },
      { muscleId: 'wrist-flexors', label: 'Wrist Flexors (Grip)', role: 'stabilizer', percentEstimate: 6 },
    ],
    vectorFrames: [
      {
        id: 'rdl-1',
        phaseLabel: '1. Tall Setup',
        cueCaption: 'Feet hip-width, slight soft knees, shoulders packed down & dumbbells grazing front thighs.',
        svgComponentKey: 'rdl-setup',
      },
      {
        id: 'rdl-2',
        phaseLabel: '2. Hip Hinge',
        cueCaption: 'Push hips straight back keeping spine flat & dumbbells close to shins to mid-shin stretch.',
        svgComponentKey: 'rdl-hinge',
      },
      {
        id: 'rdl-3',
        phaseLabel: '3. Stand Tall',
        cueCaption: 'Drive hips forward smoothly squeezing glutes at upright lockout — zero lower-back lean back.',
        svgComponentKey: 'rdl-stand',
      },
    ],
    anatomyImage: {
      src: '/illustrations/dumbbell-romanian-deadlift.webp',
      alt: 'Medical-textbook style anatomical illustration of the dumbbell Romanian deadlift highlighting primary hamstrings in red, secondary glutes in orange, and stabilizing lower back and forearms in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 view • mid-shin hinge stretch',
    },
    formGuide: {
      summary:
        'The signature free-weight hip hinge developing long hamstring strength, glute extension power, and rock-solid neutral spinal bracing.',
      steps: [
        {
          title: 'Stand tall with soft knees & packed lats',
          instruction:
            'Stand feet hip-width apart holding dumbbells snugly against the fronts or outer fronts of your thighs. Unlock knees softly (~10–15° bend — keep this exact angle locked), pull shoulder blades slightly back and down, and brace your midsection.',
        },
        {
          title: 'Push hips straight back like closing a door',
          instruction:
            'Inhale and hinge smoothly backward — imagine pressing your glutes straight back toward a wall behind you while letting the dumbbells "shave" closely down the front of your thighs and shins.',
        },
        {
          title: 'Pause at peak hamstring stretch',
          instruction:
            'Stop descending as soon as your hips stop traveling backward (usually around knee-to-mid-shin level) with a deep hamstring stretch and completely flat neutral spine. Pause quietly for 1 full second.',
        },
        {
          title: 'Drive hips forward to tall lockout',
          instruction:
            'Exhale and push through your mid-foot/heels, sweeping your hips forward until standing tall and vertical squeezing glutes softly — never lean backward past straight.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Spine remains rigidly flat from head to tailbone (tuck chin gently to neutral).' },
        { category: 'Grip', cue: 'Dumbbells stay glued right beside legs — never drifting forward into empty air.' },
        { category: 'Bracing', cue: '360° trunk brace locked before hips hinge back; lats stay tight.' },
        { category: 'Breathing', cue: 'Inhale/brace at the top; exhale steadily on the return past knee height.' },
        { category: 'ROM', cue: 'Stop when hips quit moving back — reaching lower only rounds the lumbar spine.' },
      ],
      commonMistakes: [
        {
          mistake: 'Rounding the lower back chasing the floor',
          whyItMatters: 'Shifts tension straight off the hamstrings onto lumbar spinal discs.',
          fix: 'Stop at mid-shin (or right below knees) the instant your hips stop pushing backward.',
        },
        {
          mistake: 'Letting the dumbbells drift far forward ahead of shins',
          whyItMatters: 'Multiplies lower-back lever stress immediately.',
          fix: 'Keep lats squeezed and brush weights snugly down the fronts of your legs.',
        },
        {
          mistake: 'Bending knees more and turning it into a squat',
          whyItMatters: 'Takes the stretch straight off the hamstrings.',
          fix: 'Freeze the slight ~15° knee bend and push ONLY the hips backward.',
        },
      ],
      safetyNotes: [
        'Practice the bodyweight dowel/wall-touch hip hinge before loading heavier dumbbells.',
        'Use lifting straps only if forearm grip fails consistently before your hamstrings.',
      ],
      easierVariant: 'Lighter Dumbbell RDL stopping cleanly just below the knees',
      harderVariant: 'Barbell Romanian Deadlift or Single-Leg Dumbbell RDL',
    },
    relatedSlugs: ['lying-leg-curl', 'barbell-hip-thrust', '45-back-extension'],
    sources: [
      {
        title: 'BarBend — Romanian Deadlift Complete Guide',
        url: 'https://barbend.com/romanian-deadlift/',
      },
      {
        title: 'WeightTraining.Guide — Dumbbell Straight-Leg / Hinge Guide',
        url: 'https://weighttraining.guide/exercises/dumbbell-straight-leg-deadlift/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'lying-leg-curl',
    name: 'Lying Leg Curl',
    altNames: ['Prone Hamstring Curl', 'Machine Lying Leg Curl'],
    category: 'strength',
    primaryMuscle: 'hamstrings',
    bodyViews: ['back'],
    equipment: 'machine',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Side handles gripped lightly for hip stability',
    starterPrescription: '3 × 10–15 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale curling pad smoothly toward glutes; inhale lowering over 3 seconds.',
    activations: [
      { muscleId: 'biceps-femoris', label: 'Outer Hamstring (Biceps Femoris)', role: 'primary', percentEstimate: 43 },
      { muscleId: 'semitendinosus-semimembranosus', label: 'Inner Hamstrings (Semitendinosus & Semimembranosus)', role: 'primary', percentEstimate: 43 },
      { muscleId: 'gastrocnemius', label: 'Gastrocnemius (Knee Assist)', role: 'secondary', percentEstimate: 14 },
    ],
    vectorFrames: [
      {
        id: 'legcurl-1',
        phaseLabel: '1. Pad Setup',
        cueCaption: 'Knees lined up just past bench edge/pivot axle; ankle pad snug above heels; hips pressed down.',
        svgComponentKey: 'legcurl-setup',
      },
      {
        id: 'legcurl-2',
        phaseLabel: '2. Curl & Squeeze',
        cueCaption: 'Exhale and bend knees curling pad smoothly toward glutes; keep hips glued flat to pad.',
        svgComponentKey: 'legcurl-curl',
      },
      {
        id: 'legcurl-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Extend knees steadily over 3s to near-straight bottom stretch without slamming stack.',
        svgComponentKey: 'legcurl-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/lying-leg-curl.webp',
      alt: 'Medical-textbook style anatomical illustration of the lying leg curl machine highlighting primary hamstrings in red and secondary gastrocnemius calves in orange.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 prone machine view • peak curl',
    },
    formGuide: {
      summary:
        'A direct prone knee-flexion machine isolation exercise targeting the hamstrings thoroughly with zero lower-back bracing fatigue.',
      steps: [
        {
          title: 'Align knee joints with machine pivot',
          instruction:
            'Lie face down on the padded bench so your kneecaps sit just past the lower edge of the pad, aligned cleanly with the machine’s pivot axis. Position the ankle roller snugly just above your heels (Achilles region).',
        },
        {
          title: 'Anchor hips gently into the pad',
          instruction:
            'Hold the front/side handles lightly and lightly engage your glutes/abs to press the front of your hips comfortably down into the bench pad. Keep your neck neutral looking slightly down.',
        },
        {
          title: 'Curl heels cleanly toward glutes',
          instruction:
            'Exhale and flex strictly at the knees, sweeping the roller smoothly upward toward the backs of your thighs while keeping hips pinned flat — pause 1 full second at peak squeeze.',
        },
        {
          title: 'Lower over 3 slow seconds',
          instruction:
            'Inhale and lower the weight smoothly until legs are nearly straight (keep light tension without slamming the weight stack or hyperextending knees).',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Knees line up directly beside the machine pivot bolt for natural joint tracking.' },
        { category: 'Bracing', cue: 'Front of pelvis/hips stay continuously glued against the bench pad.' },
        { category: 'Grip', cue: 'Light steady grip on handles — avoid violently yanking the torso upward.' },
        { category: 'Breathing', cue: 'Exhale curling upward; inhale lowering down.' },
        { category: 'ROM', cue: 'Full controlled stretch near straight knees and crisp 1s peak contraction.' },
      ],
      commonMistakes: [
        {
          mistake: 'Hips popping high off the bench during hard reps',
          whyItMatters: 'Shortens hamstring leverage and forces the lower back to arch hard.',
          fix: 'Drop the pin weight by 15–20% and actively pin your hip bones into the bench.',
        },
        {
          mistake: 'Ankle pad placed too high on the calves',
          whyItMatters: 'Feels unstable and shortens knee-flexion leverage.',
          fix: 'Slide the roller down right behind the Achilles just above the heel.',
        },
        {
          mistake: 'Dropping legs down fast to slam the stack',
          whyItMatters: 'Misses eccentric hamstring work and jars the knee.',
          fix: 'Use a smooth 3-second lowering tempo pausing gently before bottoming out.',
        },
      ],
      safetyNotes: [
        'Keep toes relaxed/slightly flexed comfortably if pointing toes causes calf cramping.',
        'Stop immediately if sharp discomfort occurs behind the knee joint.',
      ],
      easierVariant: 'Lighter pin weight or alternating Single-Leg Stability-Ball Curl',
      harderVariant: '2-Down / 1-Up Eccentric Overload Lying Leg Curl or 2s peak pause',
    },
    relatedSlugs: ['dumbbell-romanian-deadlift', 'seated-calf-raise', 'glute-bridge'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Lying Hamstrings Curl',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/153/lying-hamstrings-curl/',
      },
      {
        title: 'WeightTraining.Guide — Lying Leg Curl Instructions',
        url: 'https://weighttraining.guide/exercises/lying-leg-curl/',
      },
    ],
    reviewedAt: '2026-12-24',
  },
  {
    slug: 'bulgarian-split-squat',
    name: 'Bulgarian Split Squat',
    altNames: ['Rear-Foot-Elevated Split Squat', 'RFESS', 'Dumbbell Bulgarian Split Squat'],
    category: 'strength',
    primaryMuscle: 'quads',
    bodyViews: ['front', 'back'],
    equipment: 'dumbbells',
    difficulty: 'intermediate',
    mechanic: 'compound',
    force: 'squat',
    grip: 'Neutral dumbbell grip hanging relaxed at sides',
    starterPrescription: '3 × 8–10 reps / leg',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Inhale lowering smoothly toward the floor; exhale driving tall through the front foot.',
    activations: [
      { muscleId: 'vastus-lateralis', label: 'Outer Quad (Vastus Lateralis)', role: 'primary', percentEstimate: 17 },
      { muscleId: 'vastus-medialis', label: 'Inner Quad / VMO (Vastus Medialis)', role: 'primary', percentEstimate: 17 },
      { muscleId: 'rectus-femoris', label: 'Rectus Femoris', role: 'primary', percentEstimate: 14 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'secondary', percentEstimate: 24 },
      { muscleId: 'gluteus-medius', label: 'Gluteus Medius (Hip Level)', role: 'secondary', percentEstimate: 10 },
      { muscleId: 'adductors', label: 'Adductors (Balance & Drive)', role: 'secondary', percentEstimate: 10 },
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Brace)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'bss-1',
        phaseLabel: '1. Split Setup',
        cueCaption: 'Laces of rear foot resting lightly on bench, front foot tripod flat ahead, torso tall & braced.',
        svgComponentKey: 'bss-setup',
      },
      {
        id: 'bss-2',
        phaseLabel: '2. Bottom Depth',
        cueCaption: 'Lower rear knee gently ~1 inch from floor (~90° front bend), slight ~10° forward lean, heel flat.',
        svgComponentKey: 'bss-bottom',
      },
      {
        id: 'bss-3',
        phaseLabel: '3. Drive Up',
        cueCaption: 'Push floor away through the full front foot keeping knee aligned over toes; keep rear foot quiet.',
        svgComponentKey: 'bss-drive',
      },
    ],
    anatomyImage: {
      src: '/illustrations/bulgarian-split-squat.webp',
      alt: 'Medical-textbook style anatomical illustration of the dumbbell Bulgarian split squat highlighting primary quadriceps heads in red, secondary glutes and adductors in orange, and stabilizing core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 view • bottom split-squat depth',
    },
    formGuide: {
      summary:
        'A demanding single-leg split squat with the rear foot elevated on a bench to build strong quads, glutes, and hip stability while ironing out left–right strength gaps.',
      steps: [
        {
          title: 'Dial in your stance distance',
          instruction:
            'Sit on the front edge of a sturdy knee-height bench and extend your working leg straight out in front with heel on the floor — that foot placement is a reliable starting marker. Stand up holding dumbbells at your sides and rest the top laces (or tucked toes) of your rear foot gently on the bench.',
        },
        {
          title: 'Square hips & set a tripod front foot',
          instruction:
            'Keep feet hip-width apart (never lined up single-file like a tightrope) so balance feels solid. Root your front heel, big-toe pad, and pinky-toe pad firmly into the floor and brace your ribs down over your pelvis.',
        },
        {
          title: 'Lower straight down & slightly back',
          instruction:
            'Inhale and lower smoothly over 3 seconds until your back knee hovers roughly 1 inch off the floor and your front thigh nears parallel. Maintain a calm upright-to-slight ~10° forward torso lean (slightly more lean shifts extra emphasis toward the glutes).',
        },
        {
          title: 'Drive tall through the front leg',
          instruction:
            'Exhale and press evenly through your front mid-foot and heel to rise cleanly back to standing, keeping the rear leg relaxed solely as a kickstand. Finish all reps on one side before switching.',
        },
      ],
      properFormChecklist: [
        { category: 'Stance', cue: 'Hip-width lateral spacing prevents wobbling; rear foot rests lightly as balance support only.' },
        { category: 'Alignment', cue: 'Front knee tracks cleanly over the second and third toes without caving inward.' },
        { category: 'Bracing', cue: 'Torso stays tall and braced — avoid collapsing your chest onto your front thigh.' },
        { category: 'Breathing', cue: 'Inhale on the controlled 3s descent; exhale driving upward past the sticking point.' },
        { category: 'ROM', cue: 'Control the back knee softly to ~1 inch above the floor with front heel flat.' },
      ],
      commonMistakes: [
        {
          mistake: 'Pushing heavily off the back leg on the bench',
          whyItMatters: 'Turns the rear hip flexor into a crutch and robs the front quad and glute of work.',
          fix: 'Rest your rear shoelaces lightly and think "85–90% of my weight stays on the front foot."',
        },
        {
          mistake: 'Setting up on a tightrope line',
          whyItMatters: 'Destroys frontal-plane stability so balance gives out long before leg muscles.',
          fix: 'Widen the stance slightly laterally so feet travel on parallel railroad tracks.',
        },
        {
          mistake: 'Standing on a bench that is far too tall',
          whyItMatters: 'Pulls the front of the rear hip tight and arches the lower back at bottom depth.',
          fix: 'Use a lower step/box or bench roughly at mid-shin to knee height.',
        },
      ],
      safetyNotes: [
        'Use a soft foam pad beneath the rear-knee landing zone so you can judge depth without bruising your kneecap.',
        'Start with bodyweight holding onto a rack lightly until balance and hip symmetry feel locked in.',
      ],
      easierVariant: 'Bodyweight Split Squat (rear foot flat on floor) or rack-supported BSS',
      harderVariant: 'Front-Foot-Elevated Deficit BSS or 2-second bottom pause',
    },
    relatedSlugs: ['dumbbell-reverse-lunge', 'barbell-back-squat', 'side-lying-hip-abduction'],
    sources: [
      {
        title: 'WeightTraining.Guide — Dumbbell Bulgarian Split Squat Guide',
        url: 'https://weighttraining.guide/exercises/dumbbell-bulgarian-split-squat/',
      },
      {
        title: 'BarBend — Bulgarian Split Squat Guide',
        url: 'https://barbend.com/bulgarian-split-squat/',
      },
      {
        title: 'PubMed (PMID 40867012) — Muscle Activation in Bulgarian Split Squat Variations (2025)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/40867012/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'leg-extension',
    name: 'Leg Extension',
    altNames: ['Seated Leg Extension', 'Machine Knee Extension'],
    category: 'strength',
    primaryMuscle: 'rectus-femoris',
    bodyViews: ['front'],
    equipment: 'machine',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'push',
    grip: 'Side seat handles gripped steadily to anchor hips down',
    starterPrescription: '3 × 10–15 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale extending knees cleanly upward; inhale lowering smoothly over 3 seconds.',
    activations: [
      { muscleId: 'rectus-femoris', label: 'Rectus Femoris', role: 'primary', percentEstimate: 36 },
      { muscleId: 'vastus-lateralis', label: 'Outer Quad (Vastus Lateralis)', role: 'secondary', percentEstimate: 29 },
      { muscleId: 'vastus-medialis', label: 'Inner Quad / VMO (Vastus Medialis)', role: 'secondary', percentEstimate: 29 },
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Seat Brace)', role: 'stabilizer', percentEstimate: 6 },
    ],
    vectorFrames: [
      {
        id: 'legext-1',
        phaseLabel: '1. Pivot Setup',
        cueCaption: 'Knees aligned beside machine pivot bolt, shin pad snug just above ankles, backrest set comfortably.',
        svgComponentKey: 'legext-setup',
      },
      {
        id: 'legext-2',
        phaseLabel: '2. Peak Extend',
        cueCaption: 'Extend smoothly until knees reach near-straight without harsh snapping; squeeze quads 1 second.',
        svgComponentKey: 'legext-top',
      },
      {
        id: 'legext-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower steadily over 3 seconds keeping hips glued to seat — stop shy of slamming the stack.',
        svgComponentKey: 'legext-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/leg-extension.webp',
      alt: 'Medical-textbook style anatomical illustration of a seated leg extension machine highlighting primary rectus femoris in red, secondary outer and inner quads in orange, and stabilizing core in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 seated machine view • peak extension',
    },
    formGuide: {
      summary:
        'A seated machine knee-extension isolation lift training all three visible quadriceps heads directly — and uniquely challenging the biarticular rectus femoris without lower-back fatigue.',
      steps: [
        {
          title: 'Align knees with the pivot axle',
          instruction:
            'Adjust the backrest so the backs of your knees sit flush against the front seat edge and line up directly alongside the machine’s pivot bolt. Position the lower roller pad comfortably across the bottom of your shins just above your ankles.',
        },
        {
          title: 'Slightly open hip angle if adjustable',
          instruction:
            'If your machine lets you recline the backrest slightly, a modestly open hip angle stretches the central rectus femoris more favorably than sitting rigidly jammed upright. Hold the side handles steadily to glue your hips down into the seat.',
        },
        {
          title: 'Extend smoothly & squeeze 1 second',
          instruction:
            'Exhale and straighten both knees smoothly in one controlled sweep until legs are near full extension (avoid slamming violently into lockout). Hold the peak quad contraction for 1 full second.',
        },
        {
          title: 'Lower over 3 slow seconds',
          instruction:
            'Inhale and resist the lever smoothly downward over 3 seconds until knees bend slightly past 90° (or your comfortable pain-free range) without letting the weight plates crash down between reps.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Knee joint lines up directly beside the machine pivot bolt for natural joint tracking.' },
        { category: 'Grip', cue: 'Pull gently downward on side handles to anchor pelvis flush against the seat.' },
        { category: 'Bracing', cue: 'Keep your back and glutes pinned quietly — avoid lifting hips off the pad.' },
        { category: 'Breathing', cue: 'Exhale extending up; inhale controlling down over 3 seconds.' },
        { category: 'ROM', cue: 'Full controlled bend at the bottom and crisp 1s peak squeeze at top.' },
      ],
      commonMistakes: [
        {
          mistake: 'Kicking the weight upward using momentum',
          whyItMatters: 'Reduces tension through the mid-range and spikes knee-joint impact at the top.',
          fix: 'Lighten the pin weight and move smoothly with a quiet 1-second pause at full extension.',
        },
        {
          mistake: 'Shin pad resting too high toward the knee or low on toes',
          whyItMatters: 'Too low overloads the ankles; too high shortens leverage and feels awkward.',
          fix: 'Set the roller snug across the lower shin just above the crease of the ankle.',
        },
        {
          mistake: 'Letting hips pop up off the seat pad',
          whyItMatters: 'Shortens leverage and leaks tension straight out of the quadriceps.',
          fix: 'Grip the side handles firmly and actively press your tailbone back into the seat crease.',
        },
      ],
      safetyNotes: [
        'Use moderate, controlled loads — avoid violently swinging heavy weight against locked knees.',
        'If you have active anterior knee or ACL rehab restrictions, confirm pain-free ROM angles with a clinician.',
      ],
      easierVariant: 'Lighter pin load stopping shy of deep knee bend if sore',
      harderVariant: 'Single-Leg Extension or 2-second peak isometric squeeze',
    },
    relatedSlugs: ['barbell-back-squat', 'bulgarian-split-squat', 'lying-leg-curl'],
    sources: [
      {
        title: 'WeightTraining.Guide — Leg Extension Instructions',
        url: 'https://weighttraining.guide/exercises/leg-extension/',
      },
      {
        title: 'BarBend — Leg Extension Guide',
        url: 'https://barbend.com/leg-extension/',
      },
      {
        title: 'PubMed (PMID 39699974) — Hip Flexion Angle & Quadriceps Hypertrophy in Leg Extension (2025)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39699974/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'side-lying-hip-abduction',
    name: 'Side-Lying Hip Abduction',
    altNames: ['Side Leg Lift', 'Lateral Hip Raise'],
    category: 'strength',
    primaryMuscle: 'gluteus-medius',
    bodyViews: ['front', 'back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'push',
    grip: 'Bottom arm under head; top hand lightly steadying hip or mat',
    starterPrescription: '3 × 12–15 reps / side',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale lifting the top leg cleanly sideways; inhale lowering steadily over 3 seconds.',
    activations: [
      { muscleId: 'gluteus-medius', label: 'Gluteus Medius', role: 'primary', percentEstimate: 64 },
      { muscleId: 'abductors', label: 'Abductors (TFL / Gluteus Minimus)', role: 'secondary', percentEstimate: 22 },
      { muscleId: 'obliques', label: 'Obliques (Pelvis Stacked)', role: 'stabilizer', percentEstimate: 14 },
    ],
    vectorFrames: [
      {
        id: 'hipabd-1',
        phaseLabel: '1. Stacked Setup',
        cueCaption: 'Lie squarely on your side, bottom knee softly bent, top leg straight with hips vertically stacked.',
        svgComponentKey: 'hipabd-setup',
      },
      {
        id: 'hipabd-2',
        phaseLabel: '2. Lift ~35–45°',
        cueCaption: 'Exhale lifting top leg strictly sideways (toes forward, heel leads) until ~35–45°; pause 1 second.',
        svgComponentKey: 'hipabd-lift',
      },
      {
        id: 'hipabd-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Control leg down over 3 seconds keeping hips completely quiet — stop shy of collapsing onto mat.',
        svgComponentKey: 'hipabd-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/side-lying-hip-abduction.webp',
      alt: 'Medical-textbook style anatomical illustration of the side-lying hip abduction highlighting primary gluteus medius in red, secondary outer-hip abductors in orange, and stabilizing obliques in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Low side-3/4 floor view • ~40° leg lift',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A foundational floor hip-abduction isolation exercise strongly activating the gluteus medius and lateral hip stabilizers to keep the pelvis level on single-leg tasks.',
      steps: [
        {
          title: 'Stack hips & shoulders vertically',
          instruction:
            'Lie on your side on a mat with your lower arm bent comfortably under your head for neck support and top fingertips lightly resting on your hip bone (or the floor in front for balance). Bend your bottom knee slightly (~45°) for stability and straighten your top leg directly in line with your torso.',
        },
        {
          title: 'Align toes forward & brace lightly',
          instruction:
            'Keep your top ankle neutral and kneecap pointing straight forward (never rotating toes up toward the ceiling). Engage your waist lightly so your lower torso stays long without hiking the top hip toward your ribs.',
        },
        {
          title: 'Lift sideways strictly to ~35–45°',
          instruction:
            'Exhale and raise the straight top leg smoothly upward and slightly behind your midline until roughly 35–45° high — stop before the pelvis tilts or lower back side-bends. Pause for 1 full second squeezing the outer-back glute.',
        },
        {
          title: 'Lower steadily under 3-second control',
          instruction:
            'Inhale and descend smoothly over 3 seconds nearly back down to resting height (or touch lightly) without rolling backward or letting momentum bounce the rep. Switch sides after finishing the set.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Hips and shoulders stay stacked straight vertically — back against an imaginary wall.' },
        { category: 'Stance', cue: 'Top knee straight, ankle neutral, toes pointing straight ahead (never rotated skyward).' },
        { category: 'Bracing', cue: 'Keep your side-waist steady so the leg moves at the hip socket without waist hiking.' },
        { category: 'Breathing', cue: 'Exhale raising smoothly; inhale lowering slowly over 3 seconds.' },
        { category: 'ROM', cue: 'Stop at ~35–45° — lifting higher only shifts load into the side waist and lower back.' },
      ],
      commonMistakes: [
        {
          mistake: 'Rotating toes up & rolling hips backward',
          whyItMatters: 'Hands the work off from the gluteus medius straight to the front hip flexors and TFL.',
          fix: 'Practice with your heels and glutes lightly brushing a wall behind you to block backward roll.',
        },
        {
          mistake: 'Swinging the leg way past 45°',
          whyItMatters: 'Pure hip abduction peaks near 40–45°; extra height forces side-bending lumbar compensation.',
          fix: 'Keep your fingers on the top hip bone and stop the instant it tries to hike toward your rib cage.',
        },
        {
          mistake: 'Letting the top leg drift forward in front of the torso',
          whyItMatters: 'Biases the anterior TFL rather than the outer-back gluteus medius.',
          fix: 'Keep the working leg aligned directly under or even 1 inch behind your torso line.',
        },
      ],
      safetyNotes: [
        'Use a folded mat or towel under the bottom hip bone if lying directly on a hard floor feels bony or tender.',
        'If outer-hip tendon soreness flares, reduce lift height slightly and slow down the tempo.',
      ],
      easierVariant: 'Shorter range (~25–30°) Side-Lying Hip Abduction with wall behind back',
      harderVariant: 'Light ankle weight, mini-band above knees, or Side-Plank Hip Abduction',
    },
    relatedSlugs: ['glute-bridge', 'side-lying-adductor-lift', 'side-plank'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Side-Lying Hip Abduction',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/38/side-lying-hip-abduction/',
      },
      {
        title: 'PubMed (PMID 19574661) — Gluteal Muscle Activation During Therapeutic Exercises (2009)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/19574661/',
      },
      {
        title: 'PubMed (PMID 33344003) — Systematic Review of Gluteus Medius & Minimus Exercises (2020)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33344003/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'side-lying-adductor-lift',
    name: 'Side-Lying Adductor Lift',
    altNames: ['Side-Lying Hip Adduction', 'Inner-Thigh Leg Lift'],
    category: 'strength',
    primaryMuscle: 'adductors',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'Bottom arm under head; top hand lightly planted on floor for balance',
    starterPrescription: '3 × 12–15 reps / side',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 1 },
    breathing: 'Exhale drawing the bottom leg cleanly upward; inhale lowering softly toward the mat.',
    activations: [
      { muscleId: 'adductors', label: 'Adductors (Longus, Magnus & Gracilis)', role: 'primary', percentEstimate: 72 },
      { muscleId: 'hip-flexors', label: 'Hip Flexors (Bottom Leg Control)', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'obliques', label: 'Obliques (Pelvic Alignment)', role: 'stabilizer', percentEstimate: 14 },
    ],
    vectorFrames: [
      {
        id: 'hipadd-1',
        phaseLabel: '1. Clearance Setup',
        cueCaption: 'Lie stacked on side, bend top leg with foot flat in front of lower knee, bottom leg straight.',
        svgComponentKey: 'hipadd-setup',
      },
      {
        id: 'hipadd-2',
        phaseLabel: '2. Lift Inner Thigh',
        cueCaption: 'Exhale raising straight bottom leg smoothly upward using the inner thigh; hold 1 second at top.',
        svgComponentKey: 'hipadd-lift',
      },
      {
        id: 'hipadd-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower steadily over 3 seconds back to hovering gently above the mat without rolling hips.',
        svgComponentKey: 'hipadd-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/side-lying-adductor-lift.webp',
      alt: 'Medical-textbook style anatomical illustration of the side-lying adductor lift highlighting primary inner-thigh adductors in red, secondary hip flexors in orange, and stabilizing obliques in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Low front side-lying view • lifted bottom leg',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A low-barrier bodyweight inner-thigh isolation exercise strengthening the adductor group (adductor longus, magnus, and gracilis) to balance outer-hip work and support groin resilience.',
      steps: [
        {
          title: 'Set up side-lying with top leg cleared',
          instruction:
            'Lie on your side on a mat with your lower arm supporting your head neutrally and your top fingertips resting lightly on the floor in front of your chest. Bend your top knee and step that foot flat onto the mat in front of (or slightly behind) your lower thigh to clear room for the bottom leg.',
        },
        {
          title: 'Align torso & straighten bottom leg',
          instruction:
            'Stack shoulders and hips perpendicular to the floor with ribs gently drawn in. Fully extend the bottom leg directly beneath your torso with your foot relaxed in neutral (90° ankle angle) pointing straight forward.',
        },
        {
          title: 'Lift straight bottom leg smoothly',
          instruction:
            'Exhale and draw the entire bottom leg upward toward the ceiling using your inner thigh — lifting a controlled several inches without rolling your pelvis backward. Pause 1 full second squeezing the inner thigh at top.',
        },
        {
          title: 'Lower slowly & stay stacked',
          instruction:
            'Inhale and lower steadily over 3 seconds back toward the mat (pause lightly without bouncing) before starting the next rep. Switch sides after completing the set.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Pelvis stays stacked straight vertically — avoid tipping backward toward the glutes.' },
        { category: 'Stance', cue: 'Bottom knee stays straight; foot stays neutral facing forward rather than spinning upward.' },
        { category: 'Bracing', cue: 'Light side-abdominal brace keeps your spine long and still throughout the lift.' },
        { category: 'Breathing', cue: 'Exhale lifting smoothly; inhale lowering over 3 controlled seconds.' },
        { category: 'ROM', cue: 'Pure hip adduction range is naturally modest (a few inches) — prioritize control over height.' },
      ],
      commonMistakes: [
        {
          mistake: 'Rolling hips backward to lift higher',
          whyItMatters: 'Shifts load immediately off the inner thigh into the quads and hip flexors.',
          fix: 'Rest your top hand flat in front of your torso to prevent rolling and accept a shorter, cleaner lift.',
        },
        {
          mistake: 'Bending the bottom knee to heave the leg',
          whyItMatters: 'Shortens the lever arm and leaks tension away from the adductors.',
          fix: 'Keep the working knee comfortably straight and raise smoothly from the hip socket.',
        },
        {
          mistake: 'Dropping the leg abruptly onto the floor',
          whyItMatters: 'Skips the eccentric lowering phase that builds tendon and groin resilience.',
          fix: 'Count a calm 3 seconds on the way down and lightly hover or kiss the mat.',
        },
      ],
      safetyNotes: [
        'Use extra mat padding under the bottom hip bone if side-lying pressure feels uncomfortable.',
        'Ease into groin training gradually — stop immediately if you feel sharp inner-thigh pinching or pulling.',
      ],
      easierVariant: 'Seated pillow/ball squeeze (isometric hip adduction)',
      harderVariant: 'Light ankle weight, 2-second peak pause, or Copenhagen adduction plank',
    },
    relatedSlugs: ['side-lying-hip-abduction', 'bulgarian-split-squat', 'side-plank'],
    sources: [
      {
        title: 'ACE Fitness Exercise Library — Side-Lying Hip Adduction',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/39/side-lying-hip-adduction/',
      },
      {
        title: 'PubMed (PMID 23945760) — Adductor Longus Activation During Common Hip Exercises (2014)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/23945760/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'wall-tibialis-raise',
    name: 'Wall Tibialis Raise',
    altNames: ['Wall Toe Raise', 'Bodyweight Tib Raise', 'Shin Raise'],
    category: 'strength',
    primaryMuscle: 'tibialis-anterior',
    bodyViews: ['front'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'pull',
    grip: 'No grip required — upper back and glutes braced cleanly against wall',
    starterPrescription: '3 × 15–20 reps',
    tempo: { eccentric: 3, bottomPause: 0, concentric: 1, topPause: 1 },
    breathing: 'Exhale pulling toes cleanly toward your shins; inhale lowering feet gently back down.',
    activations: [
      { muscleId: 'tibialis-anterior', label: 'Tibialis Anterior (Shin)', role: 'primary', percentEstimate: 92 },
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Wall Posture)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'tibraise-1',
        phaseLabel: '1. Wall Setup',
        cueCaption: 'Upper back & glutes flat against wall, heels stepped ~6–12 in forward, knees straight.',
        svgComponentKey: 'tibraise-setup',
      },
      {
        id: 'tibraise-2',
        phaseLabel: '2. Pull Toes High',
        cueCaption: 'Keep heels glued to floor and pull balls of feet & toes sharply upward toward shins; pause 1s.',
        svgComponentKey: 'tibraise-top',
      },
      {
        id: 'tibraise-3',
        phaseLabel: '3. Slow Lower',
        cueCaption: 'Lower feet steadily over 3 seconds with zero slapping onto the floor; repeat smoothly.',
        svgComponentKey: 'tibraise-lower',
      },
    ],
    anatomyImage: {
      src: '/illustrations/wall-tibialis-raise.webp',
      alt: 'Medical-textbook style anatomical illustration of the wall tibialis raise highlighting the primary tibialis anterior shin muscles in red and posture stabilizers in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front-3/4 wall view • peak toe lift',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A bodyweight wall-supported ankle dorsiflexion drill directly strengthening the tibialis anterior on the front of the shin to balance heavy calf training and support walking and running mechanics.',
      steps: [
        {
          title: 'Lean back comfortably against a wall',
          instruction:
            'Stand with your shoulder blades, mid-back, and glutes resting steadily against a solid wall. Walk both feet forward about 6–12 inches out from the wall (closer is easier; farther away increases shin leverage) hip-width apart.',
        },
        {
          title: 'Keep knees straight & heels rooted',
          instruction:
            'Straighten both legs softly (avoid snapping knees sharply backward into harsh hyperextension) so your weight presses cleanly down through both heels. Let arms hang relaxed at your sides.',
        },
        {
          title: 'Pull toes & forefeet sharply upward',
          instruction:
            'Exhale and dorsiflex strictly at the ankles — drawing the balls of both feet and all toes as high toward your shins as possible while heels stay glued to the floor. Pause for 1 full second squeezing the front of the shins.',
        },
        {
          title: 'Lower steadily without slapping',
          instruction:
            'Inhale and control both feet smoothly downward over 3 seconds until toes kiss the floor lightly (never letting gravity slap the forefoot down), then smoothly repeat.',
        },
      ],
      properFormChecklist: [
        { category: 'Stance', cue: 'Heels stepped ~6–12 inches forward hip-width; step closer to dial down intensity.' },
        { category: 'Alignment', cue: 'Knees remain straight and quiet throughout the set — motion happens only at the ankles.' },
        { category: 'Bracing', cue: 'Glutes and upper back remain gently anchored against the wall without hip thrusting.' },
        { category: 'Breathing', cue: 'Exhale pulling forefeet upward; inhale lowering smoothly over 3 seconds.' },
        { category: 'ROM', cue: 'Full top ankle pull with 1s shin squeeze AND quiet controlled lowering to floor.' },
      ],
      commonMistakes: [
        {
          mistake: 'Letting feet slap down loudly between reps',
          whyItMatters: 'Throws away the valuable eccentric shin contraction that trains deceleration after heel strike.',
          fix: 'Use a calm 3-second lower until soles rest quietly on the floor.',
        },
        {
          mistake: 'Bending the knees or pushing hips off the wall',
          whyItMatters: 'Uses body sway and momentum instead of pure ankle dorsiflexion strength.',
          fix: 'Step heels 2–3 inches closer to the wall so you can keep thighs and hips completely quiet.',
        },
        {
          mistake: 'Stepping too far out on day one',
          whyItMatters: 'Causes premature cramping or tiny half-reps that skip full ankle range.',
          fix: 'Start close enough to achieve 15 crisp full-height reps before inching feet farther forward.',
        },
      ],
      safetyNotes: [
        'Wear flat-soled shoes or train barefoot on a non-slip floor so your heels cannot slide forward unexpectedly.',
        'Expect a noticeable localized "shin burn" quickly — scale back rep count gently if soreness lingers into walking.',
      ],
      easierVariant: 'Seated Heel-Planted Toe Raises or Wall Tibialis Raise with heels closer (~4 in)',
      harderVariant: 'Heels stepped farther from wall, Single-Leg Wall Tibialis Raise, or banded/tib-bar raises',
    },
    relatedSlugs: ['standing-calf-raise', 'seated-calf-raise', 'barbell-back-squat'],
    sources: [
      {
        title: 'RepCount — Tibialis Raise Wall Setup & Ankle Movement',
        url: 'https://www.repcountapp.com/exercises/tibialis-raise',
      },
      {
        title: 'TeachMeAnatomy — Anterior Compartment of the Leg (Tibialis Anterior)',
        url: 'https://teachmeanatomy.info/lower-limb/muscles/leg/anterior-compartment/',
      },
      {
        title: 'PubMed (PMID 39480882) — Corrective Exercise for Weight-Bearing Ankle Dorsiflexion (2024)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39480882/',
      },
    ],
    reviewedAt: '2026-12-29',
  },
  {
    slug: 'worlds-greatest-stretch',
    name: "World's Greatest Stretch",
    altNames: ['Lunge with Thoracic Rotation', 'Deep Runner Lunge T-Spine Twist', 'Spiderman Lunge Reach'],
    category: 'warm-up',
    secondaryCategories: ['stretch'],
    timingMode: 'hold',
    holdProfile: { holdSeconds: 30, sidesLabel: 'per side', restSeconds: 10, roundsLabel: '2 rounds' },
    primaryMuscle: 'hip-flexors',
    bodyViews: ['front', 'back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'isometric',
    grip: 'No equipment — planted palms inside front foot',
    starterPrescription: '2 × 30 sec flow hold / side',
    tempo: { eccentric: 3, bottomPause: 3, concentric: 3, topPause: 2 },
    breathing: 'Inhale sinking elbow low; exhale rotating chest open toward the raised hand.',
    activations: [
      { muscleId: 'hip-flexors', label: 'Hip Flexors (Back Leg Open)', role: 'primary', percentEstimate: 32 },
      { muscleId: 'adductors', label: 'Adductors (Groin / Inner Thigh)', role: 'secondary', percentEstimate: 20 },
      { muscleId: 'hamstrings', label: 'Hamstrings (Front Leg Load)', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus (Front Hip & Brace)', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'obliques', label: 'Obliques (Thoracic Rotation)', role: 'stabilizer', percentEstimate: 14 },
    ],
    vectorFrames: [
      {
        id: 'wgs-1',
        phaseLabel: '1. Deep Runner Lunge',
        cueCaption: 'Long back leg, sink hips low, and plant both hands calmly on mat inside the front foot.',
        svgComponentKey: 'wgs-lunge',
      },
      {
        id: 'wgs-2',
        phaseLabel: '2. Inside Elbow Drop',
        cueCaption: 'Inhale and lower the near elbow softly toward the inside ankle while keeping back knee lifted.',
        svgComponentKey: 'wgs-elbow',
      },
      {
        id: 'wgs-3',
        phaseLabel: '3. Thoracic Open Reach',
        cueCaption: 'Exhale and sweep the near hand skyward, rotating upper back only as eyes follow the hand.',
        svgComponentKey: 'wgs-rotate',
      },
    ],
    anatomyImage: {
      src: '/illustrations/worlds-greatest-stretch.webp',
      alt: "Medical-textbook style anatomical illustration of the world's greatest stretch highlighting primary hip flexors in red, adductors, hamstrings, and glutes in orange, and obliques in blue.",
      aspectRatio: '16/10',
      cameraAngle: 'Side view • thoracic rotation open reach',
      status: 'pending',
    },
    formGuide: {
      summary:
        'An all-in-one dynamic warm-up combining a deep runner lunge, hip-opener elbow dip, and thoracic-spine rotation to unlock hips, groin, hamstrings, and upper back before training.',
      steps: [
        {
          title: 'Step into a deep runner lunge',
          instruction:
            'From a high plank (or stand tall and hinge down to plant hands), step one foot far forward beside the outside of your matching hand. Plant both palms inside the front foot, extend the back leg long onto the ball of the foot, and sink your hips gently down.',
        },
        {
          title: 'Dip the inside elbow low',
          instruction:
            'Inhale smoothly and guide the elbow closest to your front foot down toward the inside of your ankle. Pause briefly as the front hip and inner thigh open — stay gentle and never force the elbow to touch the mat.',
        },
        {
          title: 'Rotate open through the upper back',
          instruction:
            'Press your opposite support hand firmly into the floor. Exhale and sweep your inside arm straight up toward the ceiling, turning your chest open through the thoracic spine while following your raised hand calmly with your eyes.',
        },
        {
          title: 'Flow calmly & switch sides',
          instruction:
            'Hold the open reach for 2–3 unhurried seconds, return the hand down, and cycle slowly through the lunge-elbow-reach sequence for 30 seconds before matching sides.',
        },
      ],
      properFormChecklist: [
        { category: 'Stance', cue: 'Front heel stays glued flat to the mat with knee stacked comfortably over midfoot.' },
        { category: 'Alignment', cue: 'Back leg remains long and straight with glute lightly squeezed for front-hip stretch.' },
        { category: 'Bracing', cue: 'Anchor the grounded palm firmly so rotation comes cleanly from the upper back, not hips.' },
        { category: 'Breathing', cue: 'Inhale dipping the elbow down; long exhale sweeping the chest open skyward.' },
        { category: 'ROM', cue: 'Stop each elbow drop and rotation right where smooth muscular tension appears.' },
      ],
      commonMistakes: [
        {
          mistake: 'Letting the back knee droop passively limp',
          whyItMatters: 'Reduces hip-flexor tension and collapses active pelvic stability.',
          fix: 'Lightly tighten the back glute and quad to keep the rear leg active (or drop gently to a cushion intentionally).',
        },
        {
          mistake: 'Twisting hips wildly instead of rotating upper back',
          whyItMatters: 'Cheats thoracic mobility and lets the front knee flare off track.',
          fix: 'Keep the front knee steady near your forearm as only the chest turns open.',
        },
        {
          mistake: 'Front heel popping off the floor',
          whyItMatters: 'Tight stance shifts awkward pressure into the front knee.',
          fix: 'Take a slightly longer front step so the entire foot stays grounded.',
        },
      ],
      safetyNotes: [
        'Rest the back knee softly on a folded mat or cushion if keeping it lifted fatigues balance too fast.',
        'Place your grounded hand on a yoga block or sturdy low bench if reaching the floor rounds your back.',
      ],
      easierVariant: 'Back-Knee-Down Runner Lunge with Hands on Yoga Blocks',
      harderVariant: 'Add a controlled Hamstring Rock-Back (straighten front leg briefly) between rotations',
    },
    relatedSlugs: ['cat-cow', 'seated-hamstring-stretch', 'downward-facing-dog'],
    sources: [
      {
        title: "NASM — Recharging Your Body and Mind: Recovery Tips (World's Greatest Stretch)",
        url: 'https://www.nasm.org/resource-center/blog/recovery/recharging-your-body-and-mind',
      },
      {
        title: "Sweat — World's Greatest Stretch: How Many Muscles Does It Really Work?",
        url: 'https://sweat.com/blogs/fitness/worlds-greatest-stretch',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'seated-hamstring-stretch',
    name: 'Seated Hamstring Stretch',
    altNames: ['Floor Seated Hamstring Stretch', 'Seated Forward Hip Hinge'],
    category: 'stretch',
    secondaryCategories: ['recovery'],
    timingMode: 'hold',
    holdProfile: { holdSeconds: 30, sidesLabel: 'per side', restSeconds: 15, roundsLabel: '2–3 rounds' },
    primaryMuscle: 'hamstrings',
    bodyViews: ['back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'isolation',
    force: 'isometric',
    grip: 'No equipment — hands resting lightly on shins, thighs, or floor beside legs',
    starterPrescription: '2–3 × 30 sec hold / side',
    tempo: { eccentric: 3, bottomPause: 30, concentric: 3, topPause: 0 },
    breathing: 'Slow continuous exhales — never bounce or force your chin to your knees.',
    activations: [
      { muscleId: 'biceps-femoris', label: 'Outer Hamstring (Biceps Femoris)', role: 'primary', percentEstimate: 36 },
      { muscleId: 'semitendinosus-semimembranosus', label: 'Inner Hamstrings (Semi-T / Semi-M)', role: 'primary', percentEstimate: 38 },
      { muscleId: 'gastrocnemius', label: 'Upper Calves (Toes-Up Tension)', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'lower-back', label: 'Lower Back (Neutral Spine)', role: 'stabilizer', percentEstimate: 10 },
    ],
    vectorFrames: [
      {
        id: 'seatham-1',
        phaseLabel: '1. Tall Seated Start',
        cueCaption: 'Sit tall on mat with neutral spine, soft micro-bent knees, and toes angled gently upward.',
        svgComponentKey: 'seatham-setup',
      },
      {
        id: 'seatham-2',
        phaseLabel: '2. Flat-Back Hip Hinge',
        cueCaption: 'Hinge cleanly from the hips with a flat back until mild back-of-thigh tension appears.',
        svgComponentKey: 'seatham-hinge',
      },
      {
        id: 'seatham-3',
        phaseLabel: '3. Hold & Flex Ankle',
        cueCaption: 'Avoid rounding lower back, keep toes pulled gently toward your shin, and breathe slowly for 30 seconds.',
        svgComponentKey: 'seatham-cue',
      },
    ],
    anatomyImage: {
      src: '/illustrations/seated-hamstring-stretch.webp',
      alt: 'Medical-textbook style anatomical illustration of a seated hamstring stretch highlighting primary hamstrings in red, upper calves in orange, and stabilizing lower back in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side view on mat • flat-back hip hinge hold',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A calm, accessible static stretch targeting the hamstrings and upper calves by hinging cleanly from the hips while protecting the lower back.',
      steps: [
        {
          title: 'Sit tall on your sit bones',
          instruction:
            'Sit upright on a mat with your working leg extended straight and the opposite knee softly bent with foot tucked lightly against your inner thigh. Angle your toes lightly up toward the ceiling. Sit on a folded blanket if tilting your pelvis tall feels tough.',
        },
        {
          title: 'Set a long, neutral spine',
          instruction:
            'Imagine a string lifting the crown of your head skyward while keeping shoulders relaxed away from your ears. Rest hands lightly on your thighs or floor beside your hips.',
        },
        {
          title: 'Hinge forward from the hips',
          instruction:
            'Exhale and tip your pelvis forward with a flat back — leading softly with your belly button and chest rather than reaching your nose down. Stop right where a comfortable stretch builds along the back of the thigh.',
        },
        {
          title: 'Hold still & breathe steadily',
          instruction:
            'Hold peacefully for 30 seconds without bouncing or straining. Return upright smoothly, rest briefly, and repeat on the opposite leg.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Chest stays proud and lower back stays long/flat rather than slumping into a C-curve.' },
        { category: 'Stance', cue: 'Allow a subtle knee micro-bend if locking straight creates sharp behind-the-knee pull.' },
        { category: 'Breathing', cue: 'Slow, smooth nasal breaths tell the nervous system to let the hamstrings soften.' },
        { category: 'ROM', cue: 'Stretch to gentle 5/10 muscular tension — never pain, tingling, or pulsing bounces.' },
      ],
      commonMistakes: [
        {
          mistake: 'Rounding the spine to grab the toes',
          whyItMatters: 'Loads lumbar discs passively while actually reducing hamstring hip-hinge stretch.',
          fix: 'Stop earlier with a proud chest and hands resting comfortably on shins or thighs.',
        },
        {
          mistake: 'Bouncing rhythmically into deeper range',
          whyItMatters: 'Triggers a protective stretch reflex that tightens the muscle instead of relaxing it.',
          fix: 'Hold one calm, still position for the full 30 seconds.',
        },
        {
          mistake: 'Pushing behind a locked, hyperextended knee',
          whyItMatters: 'Places uncomfortable nerve and capsule tension directly behind the knee joint.',
          fix: 'Keep a tiny soft knee bend and focus tension squarely in the middle back-thigh belly.',
        },
      ],
      safetyNotes: [
        'Stop immediately if numbness, pins-and-needles, or sharp shooting pain travels down the leg.',
        'For lower-back comfort, practice one leg at a time with the opposite foot tucked lightly inside the thigh or perform seated on a sturdy chair.',
      ],
      easierVariant: 'Chair-Seated One-Leg Hamstring Stretch (heel resting on floor in front, flat back hinge)',
      harderVariant: 'Strap-Assisted Flat-Back Hinge held for 45 seconds per side',
    },
    relatedSlugs: ['dumbbell-romanian-deadlift', 'downward-facing-dog', 'worlds-greatest-stretch'],
    sources: [
      {
        title: 'ColumbiaDoctors Health Library — Hamstring Stretch (Seated)',
        url: 'https://www.columbiadoctors.org/health-library/multimedia/hamstring-stretch-seated/',
      },
      {
        title: 'Hartford HealthCare — Hamstring Stretch (Seated)',
        url: 'https://hartfordhealthcare.org/health-wellness/health-resources/health-library/detail?id=acl0420&lang=en-us',
      },
      {
        title: 'Cleveland Clinic — Dynamic Stretching vs. Static Stretching',
        url: 'https://health.clevelandclinic.org/dynamic-stretching-vs-static-stretching',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'jumping-jacks',
    name: 'Jumping Jacks',
    altNames: ['Side-Straddle Hops', 'Jumping Jack Cardio'],
    category: 'cardio',
    secondaryCategories: ['warm-up'],
    timingMode: 'interval',
    intervalProfile: { workSeconds: 40, restSeconds: 20, roundsLabel: '3–4 rounds' },
    primaryMuscle: 'calves',
    bodyViews: ['front', 'back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'squat',
    grip: 'No equipment — arms sweeping freely through full arc',
    starterPrescription: '3–4 × 40 sec work / 20 sec rest',
    tempo: { eccentric: 1, bottomPause: 0, concentric: 1, topPause: 0 },
    breathing: 'Continuous rhythmic breaths — inhale jumping open, exhale returning cleanly together.',
    activations: [
      { muscleId: 'gastrocnemius', label: 'Upper Calves (Spring-Off)', role: 'primary', percentEstimate: 30 },
      { muscleId: 'soleus', label: 'Lower Calves (Landing Absorption)', role: 'secondary', percentEstimate: 16 },
      { muscleId: 'lateral-deltoid', label: 'Side Deltoid (Arm Sweep)', role: 'secondary', percentEstimate: 22 },
      { muscleId: 'gluteus-medius', label: 'Gluteus Medius (Outward Hop)', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'rectus-abdominis', label: 'Rectus Abdominis (Tall Brace)', role: 'stabilizer', percentEstimate: 14 },
    ],
    vectorFrames: [
      {
        id: 'jjack-1',
        phaseLabel: '1. Tall Start',
        cueCaption: 'Feet together, arms resting at sides, knees softly unlocked, ready to spring out.',
        svgComponentKey: 'jjack-start',
      },
      {
        id: 'jjack-2',
        phaseLabel: '2. Wide Star Open',
        cueCaption: 'Hop feet wider than shoulders while sweeping arms overhead with soft elbows.',
        svgComponentKey: 'jjack-open',
      },
      {
        id: 'jjack-3',
        phaseLabel: '3. Quiet Soft Landing',
        cueCaption: 'Land softly through midfoot with knees tracking smoothly and return to steady rhythm.',
        svgComponentKey: 'jjack-land',
      },
    ],
    anatomyImage: {
      src: '/illustrations/jumping-jacks.webp',
      alt: 'Medical-textbook style anatomical illustration of jumping jacks highlighting primary calves in red, side deltoids and gluteus medius in orange, and abs in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Front view • mid-open star phase',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A classic zero-equipment rhythmic cardio and warm-up drill that raises heart rate, warms the calves and shoulders, and trains coordinated side-to-side landing mechanics.',
      steps: [
        {
          title: 'Start tall with soft knees',
          instruction:
            'Stand upright with feet close together, arms resting relaxed beside your thighs, ribs stacked softly over hips, and a tiny athletic bend in your knees.',
        },
        {
          title: 'Spring out into a wide star',
          instruction:
            'Press lightly off the balls of your feet to jump slightly wider than shoulder-width while simultaneously sweeping both arms smoothly out to the sides and up overhead with soft elbows.',
        },
        {
          title: 'Absorb quietly on landing',
          instruction:
            'Catch every landing softly through the midfoot-to-ball with knees tracking smoothly over your toes — avoid stiff-legged heel stomping.',
        },
        {
          title: 'Snap smoothly back & keep rhythm',
          instruction:
            'Reverse immediately back to feet together and arms down at your sides, flowing steadily through the full 40-second interval while breathing rhythmically.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Chest stays upright and knees track cleanly in line with toes on every landing.' },
        { category: 'Stance', cue: 'Land comfortably outside shoulder width — avoid over-striding uncomfortably wide.' },
        { category: 'Bracing', cue: 'Lightly brace your core so arms move freely without lower-back arching.' },
        { category: 'Breathing', cue: 'Steady rhythmic breathing (e.g., inhale open, exhale close) prevents gasping.' },
        { category: 'ROM', cue: 'Raise hands smoothly overhead within pain-free shoulder comfort (no forced clapping).' },
      ],
      commonMistakes: [
        {
          mistake: 'Stiff-legged loud heel landings',
          whyItMatters: 'Sends avoidable impact straight into ankles, knees, and shins.',
          fix: 'Think "ninja feet" — absorb softly through calves and slightly bent knees.',
        },
        {
          mistake: 'Letting knees cave inward when landing wide',
          whyItMatters: 'Adds awkward inward knee stress across high-rep intervals.',
          fix: 'Narrow the hop slightly and keep feet pointing mildly outward.',
        },
        {
          mistake: 'Holding your breath during fast reps',
          whyItMatters: 'Spikes perceived exertion rapidly and cuts interval stamina short.',
          fix: 'Adopt a calm, repeating breathing cadence right from rep 1.',
        },
      ],
      safetyNotes: [
        'Use low-impact Step-Jacks (step one foot out at a time with zero jump) if managing ankle, knee, hip, or pelvic-floor sensitivity.',
        'Perform on a supportive mat or forgiving floor surface wearing athletic footwear.',
      ],
      easierVariant: 'Low-Impact Step-Jacks (alternating side step out + overhead arm sweep)',
      harderVariant: 'Brisk-Tempo 60-Second Intervals or Power Star Jumps (with quiet landing reset)',
    },
    relatedSlugs: ['mountain-climbers', 'standing-calf-raise', 'wall-tibialis-raise'],
    sources: [
      {
        title: 'Healthline — Jumping Jacks: Benefits, How-To, and Variations',
        url: 'https://www.healthline.com/health/fitness-exercise/jumping-jacks',
      },
      {
        title: 'WebMD — How to Do Jumping Jacks',
        url: 'https://www.webmd.com/fitness-exercise/how-to-do-jumping-jacks',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'downward-facing-dog',
    name: 'Downward-Facing Dog',
    altNames: ['Adho Mukha Svanasana', 'Down Dog', 'Inverted-V Yoga Stretch'],
    category: 'yoga',
    secondaryCategories: ['stretch'],
    timingMode: 'hold',
    holdProfile: { holdSeconds: 30, restSeconds: 15, roundsLabel: '2–3 rounds' },
    primaryMuscle: 'hamstrings',
    bodyViews: ['front', 'back'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'isometric',
    grip: 'No equipment — palms flat on mat with fingers spread wide and pressing knuckles',
    starterPrescription: '2–3 × 30 sec hold',
    tempo: { eccentric: 3, bottomPause: 30, concentric: 3, topPause: 0 },
    breathing: 'Slow, deep nasal breaths keeping neck loose and jaw relaxed.',
    activations: [
      { muscleId: 'biceps-femoris', label: 'Outer Hamstring (Biceps Femoris)', role: 'primary', percentEstimate: 22 },
      { muscleId: 'semitendinosus-semimembranosus', label: 'Inner Hamstrings (Semi-T / Semi-M)', role: 'primary', percentEstimate: 22 },
      { muscleId: 'gastrocnemius', label: 'Upper Calves (Heel Reach)', role: 'secondary', percentEstimate: 20 },
      { muscleId: 'lats', label: 'Lats (Overhead Lengthen)', role: 'secondary', percentEstimate: 18 },
      { muscleId: 'anterior-deltoid', label: 'Front Deltoid (Press Floor)', role: 'stabilizer', percentEstimate: 18 },
    ],
    vectorFrames: [
      {
        id: 'downdog-1',
        phaseLabel: '1. Tabletop Tuck',
        cueCaption: 'Spread fingers wide on mat, tuck toes securely, and prepare to send hips up and back.',
        svgComponentKey: 'downdog-table',
      },
      {
        id: 'downdog-2',
        phaseLabel: '2. Press Back (Bent Knees OK)',
        cueCaption: 'Push mat firmly forward and away to lengthen spine into an inverted V — bend knees freely.',
        svgComponentKey: 'downdog-press',
      },
      {
        id: 'downdog-3',
        phaseLabel: '3. Align & Heels Heavy',
        cueCaption: 'Keep ears aligned by upper arms, spine long, heels reaching heavy toward floor; breathe deep.',
        svgComponentKey: 'downdog-align',
      },
    ],
    anatomyImage: {
      src: '/illustrations/downward-facing-dog.webp',
      alt: 'Medical-textbook style anatomical illustration of downward-facing dog highlighting primary hamstrings in red, calves and lats in orange, and front deltoids in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 view on mat • inverted-V alignment',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A foundational full-body yoga posture that lengthens the hamstrings, calves, and lats while building active shoulder and core support in an inverted V.',
      steps: [
        {
          title: 'Start from tabletop with wide hands',
          instruction:
            'Begin on hands and knees with fingers splayed evenly, middle fingers pointing roughly forward, hands placed slightly ahead of your shoulders, and knees beneath hips with toes tucked under.',
        },
        {
          title: 'Press hips up & back',
          instruction:
            'Exhale and push the mat firmly down and forward through your index-finger knuckles and palms while lifting your knees off the floor and sending your tailbone high and back into an inverted V.',
        },
        {
          title: 'Prioritize a long spine over straight legs',
          instruction:
            'Keep a generous bend in your knees whenever your hamstrings feel tight so your lower back stays long and flat instead of rounding. Draw your shoulder blades softly wide away from your ears and relax your head between your upper arms.',
        },
        {
          title: 'Let heels grow heavy & breathe calmly',
          instruction:
            'Allow your heels to drift gently toward the floor (they never need to touch). Take 5–6 slow, deep breaths before lowering knees smoothly down to rest.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Wrists, shoulders, and hips form one long diagonal line — flat spine beats flat heels.' },
        { category: 'Grip', cue: 'Press through all fingertips and index-finger base to take pressure out of wrists.' },
        { category: 'Bracing', cue: 'Gently draw lower ribs in and lift tailbone back without sagging into shoulders.' },
        { category: 'Breathing', cue: 'Slow deep nasal inhales and unhurried exhales throughout the 30-second hold.' },
        { category: 'ROM', cue: 'Pedal knees gently one at a time during early holds to warm stiff calves.' },
      ],
      commonMistakes: [
        {
          mistake: 'Rounding the lower back just to lock knees straight',
          whyItMatters: 'Shifts stretch away from hamstrings into slumped spinal flexion.',
          fix: 'Bend both knees 15–30° and push hips higher backward until your back straightens.',
        },
        {
          mistake: 'Dumping all body weight straight onto wrists',
          whyItMatters: 'Quickly causes wrist pinching and turns the pose into a short plank.',
          fix: 'Press the mat forward away from you to transfer weight back toward your legs.',
        },
        {
          mistake: 'Shrugging shoulders tightly into the ears',
          whyItMatters: 'Creates neck tension and blocks spacious upper-back alignment.',
          fix: 'Rotate outer armpits gently downward toward your ribs so the neck hangs free.',
        },
      ],
      safetyNotes: [
        'Use elevated hands on sturdy yoga blocks, a bench, or a wall if wrist extension or dizziness during inversions causes discomfort.',
        'Consult a clinician before holding inverted poses if you have uncontrolled high blood pressure, glaucoma, or acute shoulder/wrist injury.',
      ],
      easierVariant: "Elevated-Hands Downward Dog (on chair/wall), Bent-Knee Down Dog, or Child's Pose rest",
      harderVariant: 'Slow alternating Calf Pedals or 60-second steady nasal-breathing holds',
    },
    relatedSlugs: ['childs-pose', 'cat-cow', 'seated-hamstring-stretch'],
    sources: [
      {
        title: 'Cleveland Clinic — Yoga Poses 101: How To Do a Downward Dog Pose',
        url: 'https://health.clevelandclinic.org/downward-dog-adho-mukha-svanasana',
      },
      {
        title: 'ACE Fitness — Post-Run Yoga Routine (Downward-Facing Dog)',
        url: 'https://www.acefitness.org/resources/pros/expert-articles/5862/post-run-yoga-routine/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'kettlebell-goblet-squat',
    name: 'Kettlebell Goblet Squat',
    altNames: ['Goblet Squat', 'KB Goblet Squat', 'Anterior-Loaded Kettlebell Squat'],
    category: 'strength',
    timingMode: 'reps',
    primaryMuscle: 'quads',
    bodyViews: ['front', 'back'],
    equipment: 'kettlebells',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'squat',
    grip: 'Both hands gripping kettlebell horns snugly close to chest, thumbs wrapped securely',
    starterPrescription: '3 × 8–12 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Inhale and brace before descending between your hips; exhale driving smoothly to standing.',
    activations: [
      { muscleId: 'vastus-lateralis', label: 'Outer Quad (Vastus Lateralis)', role: 'primary', percentEstimate: 18 },
      { muscleId: 'vastus-medialis', label: 'Inner Quad / VMO (Vastus Medialis)', role: 'primary', percentEstimate: 18 },
      { muscleId: 'rectus-femoris', label: 'Rectus Femoris', role: 'primary', percentEstimate: 16 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'secondary', percentEstimate: 26 },
      { muscleId: 'abs', label: 'Abs (Anterior Counterbalance Brace)', role: 'stabilizer', percentEstimate: 14 },
      { muscleId: 'lower-back', label: 'Lower Back (Upright Posture)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'kbgoblet-1',
        phaseLabel: '1. Rack & Setup',
        cueCaption: 'Hold kettlebell by the horns tight to your chest, brace your core, and sit cleanly between your hips.',
        svgComponentKey: 'kbgoblet-setup',
      },
      {
        id: 'kbgoblet-2',
        phaseLabel: '2. Bottom Depth',
        cueCaption: 'Tall chest, knees tracking toes, elbows tucking lightly inside knees, and heels flat at depth.',
        svgComponentKey: 'kbgoblet-bottom',
      },
      {
        id: 'kbgoblet-3',
        phaseLabel: '3. Drive Up',
        cueCaption: 'Exhale driving the floor away through whole feet to stand tall with glutes gently squeezed.',
        svgComponentKey: 'kbgoblet-drive',
      },
    ],
    anatomyImage: {
      src: '/illustrations/kettlebell-goblet-squat.webp',
      alt: 'Medical-textbook style anatomical illustration of a kettlebell goblet squat highlighting primary quadriceps in red, secondary glutes in orange, and stabilizing abs and lower back in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side-3/4 view • upright deep goblet squat',
      status: 'pending',
    },
    formGuide: {
      summary:
        'An approachable front-loaded kettlebell squat that acts as a natural counterbalance, encouraging an upright torso, deep hip mobility, and crisp quad and glute strength.',
      steps: [
        {
          title: 'Hold the kettlebell snug by the horns',
          instruction:
            'Stand tall holding a kettlebell vertically against your sternum by gripping both sides of the handle ("the horns") with palms facing inward and elbows pointed comfortably down close to your ribs. Keep the bell tight to your chest — never floating out in front of you.',
        },
        {
          title: 'Set stance & brace core',
          instruction:
            'Position feet slightly wider than shoulder-width with toes turned outward roughly 15–30° to fit your hip anatomy. Ground all three points of each foot (heel, big-toe pad, pinky-toe pad), lift your chest gently, and take a steady breath bracing your midsection.',
        },
        {
          title: 'Sit between hips with elbows inside knees',
          instruction:
            'Inhale and bend hips and knees together to sit smoothly straight down between your legs while keeping your torso upright. Allow knees to track directly over your toes and tuck your elbows lightly inside your knees at the bottom without forcing them wide.',
        },
        {
          title: 'Drive the floor away to tall lockout',
          instruction:
            'Pause quietly for 1 second with heels glued flat and spine neutral. Exhale and push evenly through both feet to stand tall smoothly, gently squeezing your glutes at the top without leaning backward.',
        },
      ],
      properFormChecklist: [
        { category: 'Grip', cue: 'Kettlebell stays pinned tight to your chest throughout the entire rep — arms do not drift forward.' },
        { category: 'Stance', cue: 'Heels, big toes, and little toes stay firmly grounded flat from start to finish.' },
        { category: 'Alignment', cue: 'Torso stays tall and upright; knees track cleanly over toes with zero inward cave.' },
        { category: 'Bracing', cue: 'Core stays braced firmly against the front-loaded weight so your lower back stays neutral.' },
        { category: 'Breathing', cue: 'Inhale on the controlled descent; exhale driving cleanly up to standing.' },
        { category: 'ROM', cue: 'Lower to comfortable hip-crease-near-knee depth with elbows tucking lightly inside knees.' },
      ],
      commonMistakes: [
        {
          mistake: 'Holding the kettlebell far out away from the chest',
          whyItMatters: 'Rapidly fatigues the shoulders and pulls the torso into a rounded forward slump.',
          fix: 'Pin the bell close against your sternum and keep elbows pulled softly toward your ribs.',
        },
        {
          mistake: 'Letting heels pop up off the floor at depth',
          whyItMatters: 'Shifts load onto the toes and pushes knees awkwardly forward.',
          fix: 'Slightly widen stance, elevate heels mildly on small plates while working ankle mobility, or stop just above heel lift.',
        },
        {
          mistake: 'Allowing knees to collapse inward on the ascent',
          whyItMatters: 'Reduces glute engagement and adds avoidable medial stress to the knees.',
          fix: 'Cue gently driving knees outward in line with toes as you push the floor apart.',
        },
      ],
      safetyNotes: [
        'Use a clean hip hinge to pick up and set down heavier kettlebells between sets rather than rounding your back.',
        'If wrists or forearms fatigue from holding the horns, invert the kettlebell (handle down) and cup the underside of the sphere securely with both palms.',
      ],
      easierVariant: 'Bodyweight Squat or Goblet Squat to a sturdy Box/Bench',
      harderVariant: '3-Second Bottom Pause Goblet Squat or 1½-Rep Tempo Goblet Squat',
    },
    relatedSlugs: ['barbell-back-squat', 'smith-machine-squat', 'kettlebell-swing'],
    sources: [
      {
        title: 'BarBend — How to Do the Goblet Squat: Proper Form and Variations',
        url: 'https://barbend.com/goblet-squat/',
      },
      {
        title: 'Collins et al. (PubMed, PMID 34341315) — Differences in Muscle Activity and Kinetics Between the Goblet Squat and Landmine Squat in Men and Women (2021)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34341315/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'kettlebell-swing',
    name: 'Two-Hand Kettlebell Swing',
    altNames: ['Russian Kettlebell Swing', 'Two-Arm Kettlebell Swing', 'KB Swing'],
    category: 'strength',
    secondaryCategories: ['cardio'],
    timingMode: 'reps',
    primaryMuscle: 'gluteus-maximus',
    bodyViews: ['front', 'back'],
    equipment: 'kettlebells',
    difficulty: 'intermediate',
    mechanic: 'compound',
    force: 'hinge',
    grip: 'Both hands overhand on kettlebell handle, thumbs wrapped, wrists neutral',
    starterPrescription: '3–4 × 12–15 crisp reps',
    tempo: { eccentric: 1, bottomPause: 0, concentric: 1, topPause: 0 },
    breathing: 'Sharp inhale during the deep back-hike; crisp exhale as hips snap into a tall plank.',
    activations: [
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'primary', percentEstimate: 44 },
      { muscleId: 'biceps-femoris', label: 'Outer Hamstring (Biceps Femoris)', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'semitendinosus-semimembranosus', label: 'Inner Hamstrings (Semi-T / Semi-M)', role: 'secondary', percentEstimate: 14 },
      { muscleId: 'lower-back', label: 'Lower Back (Neutral Spine Brace)', role: 'stabilizer', percentEstimate: 12 },
      { muscleId: 'abs', label: 'Abs (Anti-Extension Plank Lock)', role: 'stabilizer', percentEstimate: 10 },
      { muscleId: 'wrist-flexors', label: 'Forearms / Grip (Loose Hooks)', role: 'stabilizer', percentEstimate: 6 },
    ],
    vectorFrames: [
      {
        id: 'kbswing-1',
        phaseLabel: '1. Hike Back (Hip Hinge)',
        cueCaption: 'Crisp hip hinge (not a squat) — hike the bell high between legs keeping a flat neutral spine.',
        svgComponentKey: 'kbswing-hike',
      },
      {
        id: 'kbswing-2',
        phaseLabel: '2. Explosive Hip Snap',
        cueCaption: 'Snap hips powerfully forward; keep arms straight and loose as hooks guiding the bell outward.',
        svgComponentKey: 'kbswing-snap',
      },
      {
        id: 'kbswing-3',
        phaseLabel: '3. Chest-Height Float',
        cueCaption: 'Lock into a tall standing plank (glutes & abs tight, no lean-back) as the bell floats to chest height.',
        svgComponentKey: 'kbswing-float',
      },
    ],
    anatomyImage: {
      src: '/illustrations/kettlebell-swing.webp',
      alt: 'Medical-textbook style anatomical illustration of the two-hand kettlebell swing highlighting primary gluteus maximus in red, secondary hamstrings in orange, and stabilizing abs, lower back, and forearms in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side view • chest-height plank float & hip-hinge arc',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A ballistic hip-hinge conditioning lift driven by explosive glute and hamstring snap — building posterior-chain power, crisp core bracing, and high-output cardio stamina.',
      steps: [
        {
          title: 'Set the floor triangle & neutral spine',
          instruction:
            'Stand feet slightly wider than shoulder-width with a kettlebell resting on the floor roughly 12 inches ahead of your toes. Hinge cleanly back from the hips (minimal knee bend, shins nearly vertical, flat lumbar spine), pack shoulder blades down, and grip the handle overhand with both hands.',
        },
        {
          title: 'Hike the bell high between your legs',
          instruction:
            'Inhale and hike the kettlebell straight backward and high between your upper thighs like a football snap, keeping forearms tucked closely near your inner thighs and maintaining a completely flat lower back.',
        },
        {
          title: 'Snap hips to a tall standing plank',
          instruction:
            'Drive feet firmly into the floor and explosively snap your hips forward until standing completely straight — squeeze glutes, quads, and abs hard simultaneously with ribs down (never lean backward past vertical). Exhale sharply at lockout.',
        },
        {
          title: 'Let arms stay loose & hinge late to absorb',
          instruction:
            'Keep your arms completely straight and relaxed like flexible hooks holding the bell so hip momentum floats it effortlessly to roughly chest height. Wait until your wrists nearly touch your upper thighs before hinging hips backward into the next rep, and park the bell forward on the floor cleanly when done.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Pure hip hinge (shins mostly vertical, hips travel back — NOT a deep knee-bending squat).' },
        { category: 'Grip', cue: 'Firm safe thumb-wrapped grip with straight neutral wrists and relaxed loose arms acting purely as hooks.' },
        { category: 'Bracing', cue: 'Flat neutral lumbar spine during the hike; rigid vertical plank (abs & glutes locked) at the top.' },
        { category: 'Breathing', cue: 'Inhale into the back-hike; crisp forceful exhale as hips snap tall at chest-height float.' },
        { category: 'ROM', cue: 'Bell floats horizontally to about chest height — zero shoulder-muscling overhead.' },
      ],
      commonMistakes: [
        {
          mistake: 'Squatting the swing instead of hinging the hips',
          whyItMatters: 'Drops knee load high and kills posterior-chain hip-snap power.',
          fix: 'Practice Romanian deadlift hip hinges first; keep shins vertical and push glutes straight back.',
        },
        {
          mistake: 'Leaning backward at the top of the swing',
          whyItMatters: 'Compresses the lower back sharply at peak horizontal momentum.',
          fix: 'Finish tall like a vertical standing plank with glutes and abs locked down together.',
        },
        {
          mistake: 'Lifting the bell with the shoulders (front raise)',
          whyItMatters: 'Wastes energy and strains anterior shoulders instead of training explosive hips.',
          fix: 'Use "towel swings" temporarily or focus on letting arms stay relaxed ropes powered purely by the hips.',
        },
      ],
      safetyNotes: [
        'Inspect the kettlebell handle and clear ~6 feet of open space ahead before swinging.',
        'Master a calm bodyweight hip hinge and dumbbell RDL before adding ballistic kettlebell swing momentum; stop the set immediately if your lower back rounds.',
      ],
      easierVariant: 'Dead-Stop Kettlebell Hike or Kettlebell/Dumbbell Romanian Deadlift',
      harderVariant: 'Single-Arm Kettlebell Swing or Timed EMOM Swing Intervals',
    },
    relatedSlugs: ['dumbbell-romanian-deadlift', 'glute-bridge', 'kettlebell-goblet-squat'],
    sources: [
      {
        title: 'WeightTraining.Guide — Kettlebell Swing Exercise Instructions',
        url: 'https://weighttraining.guide/exercises/kettlebell-swing/',
      },
      {
        title: 'McGill & Marshall (PubMed, PMID 21997449) — Kettlebell Swing, Snatch, and Bottoms-Up Carry: Back and Hip Muscle Activation, Motion, and Low Back Loads (2012)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/21997449/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
  {
    slug: 'smith-machine-squat',
    name: 'Smith Machine Squat',
    altNames: ['Smith Machine Back Squat', 'Guided-Rail Squat'],
    category: 'strength',
    timingMode: 'reps',
    primaryMuscle: 'quads',
    bodyViews: ['front', 'back'],
    equipment: 'smith-machine',
    difficulty: 'beginner',
    mechanic: 'compound',
    force: 'squat',
    grip: 'Overhand, thumbs wrapped around the fixed-track bar, wrists straight',
    starterPrescription: '3 × 8–12 reps',
    tempo: { eccentric: 3, bottomPause: 1, concentric: 1, topPause: 0 },
    breathing: 'Deep belly breath and brace before descending; exhale smoothly driving up the fixed track.',
    activations: [
      { muscleId: 'vastus-lateralis', label: 'Outer Quad (Vastus Lateralis)', role: 'primary', percentEstimate: 20 },
      { muscleId: 'vastus-medialis', label: 'Inner Quad / VMO (Vastus Medialis)', role: 'primary', percentEstimate: 20 },
      { muscleId: 'rectus-femoris', label: 'Rectus Femoris', role: 'primary', percentEstimate: 16 },
      { muscleId: 'gluteus-maximus', label: 'Gluteus Maximus', role: 'secondary', percentEstimate: 28 },
      { muscleId: 'lower-back', label: 'Lower Back (Brace)', role: 'stabilizer', percentEstimate: 8 },
      { muscleId: 'abs', label: 'Abs (Trunk Brace)', role: 'stabilizer', percentEstimate: 8 },
    ],
    vectorFrames: [
      {
        id: 'smithsq-1',
        phaseLabel: '1. Setup & Foot Position',
        cueCaption: 'Set safety stops first, bar snug on upper traps, feet slightly forward of the fixed rail; unlock bar.',
        svgComponentKey: 'smithsq-setup',
      },
      {
        id: 'smithsq-2',
        phaseLabel: '2. Sit Back to Parallel',
        cueCaption: 'Sit smoothly back toward parallel keeping heels flat and torso upright, safety stops positioned below.',
        svgComponentKey: 'smithsq-bottom',
      },
      {
        id: 'smithsq-3',
        phaseLabel: '3. Drive Up & Re-Rack',
        cueCaption: 'Exhale driving straight up the vertical track through whole feet; rotate wrists firmly to lock hooks.',
        svgComponentKey: 'smithsq-drive',
      },
    ],
    anatomyImage: {
      src: '/illustrations/smith-machine-squat.webp',
      alt: 'Medical-textbook style anatomical illustration of a Smith machine squat highlighting primary quadriceps in red, secondary glutes in orange, and stabilizing core and lower back in blue.',
      aspectRatio: '16/10',
      cameraAngle: 'Side view • fixed vertical rail parallel squat',
      status: 'pending',
    },
    formGuide: {
      summary:
        'A fixed-track barbell squat offering built-in balance support and adjustable safety stops so lifters can focus cleanly on upright quad and glute output.',
      steps: [
        {
          title: 'Set bar height & safety stops first',
          instruction:
            'Adjust the Smith bar hooks just below shoulder height and lock both mechanical safety stops 1–2 inches beneath the bottom of your target squat depth before adding load or stepping underneath.',
        },
        {
          title: 'Position feet slightly forward of the rail',
          instruction:
            'Step under the bar resting it comfortably across your upper traps (never directly on neck bones) and grip overhand with thumbs wrapped. Walk your feet slightly ahead of your hips/the vertical rail — roughly shoulder-width with toes turned mildly out — so your hips and knees stack cleanly against the fixed track.',
        },
        {
          title: 'Rotate wrists to unlock & sit back',
          instruction:
            'Stand tall to unweight the bar, twist your wrists smoothly forward/back to disengage the rail hooks, and brace your core 360°. Inhale and sit smoothly downward and slightly back toward parallel while keeping your torso upright and heels glued flat.',
        },
        {
          title: 'Drive straight up & re-rack safely',
          instruction:
            'Exhale and push evenly through midfoot and heels to stand straight up the rail until knees and hips finish smoothly extended. After the final rep, rotate your wrists firmly until both rail hooks lock solidly into their pegs before letting go.',
        },
      ],
      properFormChecklist: [
        { category: 'Alignment', cue: 'Feet placed slightly ahead of the fixed vertical rail so torso stays upright and knees stack comfortably.' },
        { category: 'Grip', cue: 'Thumbs wrapped securely; wrists stay neutral during reps and rotate decisively to lock/unlock hooks.' },
        { category: 'Stance', cue: 'Entire tripod foot (heel, big-toe ball, pinky-toe ball) stays firmly grounded without rolling.' },
        { category: 'Bracing', cue: '360° trunk brace locked before bending knees so lower back remains neutral.' },
        { category: 'Breathing', cue: 'Inhale deeply before lowering; exhale steadily past the sticking point driving upward.' },
        { category: 'ROM', cue: 'Lower cleanly toward parallel (stopping above mechanical safety stops) with zero bounce.' },
      ],
      commonMistakes: [
        {
          mistake: 'Standing directly underneath the fixed rail like a free-weight squat',
          whyItMatters: 'Can push heels off the floor and place awkward shear torque on the lower back or knees against the rigid vertical path.',
          fix: 'Test with an empty bar first and slide feet a few inches ahead of the rail until descent feels smooth and flat-footed.',
        },
        {
          mistake: 'Forgetting to set the lower safety stops',
          whyItMatters: 'Removes the key safety advantage of training solo on a Smith machine.',
          fix: 'Always drop and latch both safety catches just below your bottom squat height before every set.',
        },
        {
          mistake: 'Assuming the Smith bar weighs 45 lb / 20 kg',
          whyItMatters: 'Counterbalanced rails often weigh far less (typically 10–25 lb effective weight), causing inaccurate load tracking.',
          fix: 'Check the machine frame placard so progression stays consistent on the same machine.',
        },
      ],
      safetyNotes: [
        'Rotate wrists carefully and confirm visually that both hooks engage securely before relaxing under the bar at set completion.',
        'Because the fixed rail limits natural stabilizing recruitment, pair Smith squats occasionally with free-weight squats or goblet squats for balanced coordination.',
      ],
      easierVariant: 'Kettlebell Goblet Squat or Light Empty-Bar Smith Machine Squat',
      harderVariant: '2-Second Paused Parallel Smith Machine Squat or Slow 4-Second Eccentric Reps',
    },
    relatedSlugs: ['barbell-back-squat', 'kettlebell-goblet-squat', 'smith-machine-incline-press'],
    sources: [
      {
        title: 'WeightTraining.Guide — Smith Machine Squat Instructions',
        url: 'https://weighttraining.guide/exercises/smith-machine-squat/',
      },
      {
        title: 'Schwanbeck et al. (PubMed, PMID 19855308) — A Comparison of Free Weight Squat to Smith Machine Squat Using Electromyography (2009)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/19855308/',
      },
      {
        title: 'Marcos-Frutos et al. (PubMed, PMID 39740659) — Comparative Effects of the Free Weights and Smith Machine Squat and Bench Press (2025)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/39740659/',
      },
    ],
    reviewedAt: '2026-12-30',
  },
];
