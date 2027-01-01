export type StandardMuscleId =
  | 'chest'
  | 'upper-back-lats'
  | 'lower-back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'core'
  | 'glutes'
  | 'quads'
  | 'hamstrings'
  | 'calves';

export type IntermediateMuscleId =
  | 'upper-chest'
  | 'mid-lower-chest'
  | 'traps'
  | 'lats'
  | 'rhomboids-mid-back'
  | 'anterior-deltoid'
  | 'lateral-deltoid'
  | 'posterior-deltoid'
  | 'brachialis'
  | 'wrist-flexors'
  | 'wrist-extensors'
  | 'abs'
  | 'obliques'
  | 'gluteus-maximus'
  | 'gluteus-medius'
  | 'hip-flexors'
  | 'adductors'
  | 'abductors'
  | 'gastrocnemius'
  | 'soleus'
  | 'tibialis-anterior';

export type DetailedMuscleId =
  | 'upper-traps'
  | 'mid-traps'
  | 'lower-traps'
  | 'serratus-anterior'
  | 'teres-major'
  | 'infraspinatus'
  | 'biceps-long-head'
  | 'biceps-short-head'
  | 'triceps-long-head'
  | 'triceps-lateral-head'
  | 'triceps-medial-head'
  | 'brachioradialis'
  | 'rectus-abdominis'
  | 'rectus-femoris'
  | 'vastus-lateralis'
  | 'vastus-medialis'
  | 'biceps-femoris'
  | 'semitendinosus-semimembranosus';

// Keeps all 12 StandardMuscleId and 21 IntermediateMuscleId URLs backward-compatible.
export type MuscleId = StandardMuscleId | IntermediateMuscleId | DetailedMuscleId;

export type MapZoomRegion = 'full' | 'upper' | 'core' | 'legs';

export type BodyView = 'front' | 'back';

// Progressive body-map granularity levels (v1 ships 'standard';
// 'intermediate' and 'detailed' expand in Sprints 10.1-B/C;
// 'joints' lives in the Section 10.2 Stretches & Mobility section).
export type MapLayer = 'standard' | 'intermediate' | 'detailed' | 'joints';
export type MuscleMapLayer = Exclude<MapLayer, 'joints'>;

export interface SvgStrokeStyle {
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
}

export type SvgDetailLineSpec = (
  | { kind: 'path'; d: string }
  | { kind: 'line'; x1: number; y1: number; x2: number; y2: number }
) &
  SvgStrokeStyle;

export type SvgShapeSpec =
  | ({ kind: 'path'; d: string; fill?: string } & SvgStrokeStyle)
  | ({ kind: 'line'; x1: number; y1: number; x2: number; y2: number } & SvgStrokeStyle)
  | { kind: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { kind: 'rect'; x: number; y: number; width: number; height: number; rx?: number };

export interface SilhouetteShapeSpec {
  shape: SvgShapeSpec;
  className: 'body-silhouette' | 'body-detail-line';
}

export interface BodyMapRegionSpec {
  regionId: string;
  muscleId: MuscleId;
  shapes: readonly SvgShapeSpec[];
  /** Interior striation/fiber lines; renderer defaults to fill="none", stroke="currentColor", pointerEvents="none". */
  detailLines?: readonly SvgDetailLineSpec[];
}

export interface BodyMapLayerSpec {
  layer: MuscleMapLayer;
  viewBox: string;
  views: Record<
    BodyView,
    {
      ariaLabel: string;
      silhouette: readonly SilhouetteShapeSpec[];
      regions: readonly BodyMapRegionSpec[];
    }
  >;
}

// Multi-category exercise modalities; exercises declare one primary category
// and may tag additional secondaryCategories.
export type ExerciseCategory =
  | 'strength'
  | 'warm-up'
  | 'stretch'
  | 'cardio'
  | 'yoga'
  | 'recovery'
  | 'pilates'
  | 'mobility';

export type Equipment =
  | 'bodyweight'
  | 'dumbbells'
  | 'barbell'
  | 'cable'
  | 'machine'
  | 'kettlebells'
  | 'smith-machine'
  | 'resistance-band';

export type TimingMode = 'reps' | 'hold' | 'interval';

export interface HoldProfile {
  holdSeconds: number;
  sidesLabel?: string;
  restSeconds?: number;
  roundsLabel?: string;
}

export interface IntervalProfile {
  workSeconds: number;
  restSeconds: number;
  roundsLabel?: string;
}
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type Mechanic = 'compound' | 'isolation';
export type ForceType = 'push' | 'pull' | 'hinge' | 'squat' | 'carry' | 'isometric';
export type MuscleRole = 'primary' | 'secondary' | 'stabilizer';
export type DrawingMode = 'vector' | 'anatomy';

export interface MuscleDefinition {
  id: MuscleId;
  name: string;
  latinName: string;
  views: BodyView[];
  description: string;
  plannedSubMuscles: string[]; // Shown transparently on muscle detail cards & future map roadmap
  mapLayer: MapLayer;
  layers?: readonly MuscleMapLayer[];
  parentMuscleId?: MuscleId;
  plannedV1Count: number; // 2 for v1 Basic groups; 0 for sub-muscles added later
}

export interface MuscleActivation {
  muscleId: MuscleId;
  label: string;
  role: MuscleRole;
  percentEstimate: number; // Illustrative learning guide; sums to 100
}

export type Wave2VectorPoseKey =
  | 'inclpress-setup'
  | 'inclpress-bottom'
  | 'inclpress-press'
  | 'scappush-setup'
  | 'scappush-retract'
  | 'scappush-protract'
  | 'shrug-setup'
  | 'shrug-top'
  | 'shrug-lower'
  | 'facepull-setup'
  | 'facepull-pull'
  | 'facepull-return'
  | 'yraise-setup'
  | 'yraise-lift'
  | 'yraise-lower'
  | 'reardelt-setup'
  | 'reardelt-open'
  | 'reardelt-lower'
  | 'pullup-hang'
  | 'pullup-top'
  | 'pullup-lower'
  | 'extrot-setup'
  | 'extrot-open'
  | 'extrot-return'
  | 'revwrist-stretch'
  | 'revwrist-lift'
  | 'revwrist-lower'
  | 'sideplank-setup'
  | 'sideplank-hold'
  | 'sideplank-cue'
  | 'kneeraise-hang'
  | 'kneeraise-top'
  | 'kneeraise-lower'
  | 'bss-setup'
  | 'bss-bottom'
  | 'bss-drive'
  | 'legext-setup'
  | 'legext-top'
  | 'legext-lower'
  | 'hipabd-setup'
  | 'hipabd-lift'
  | 'hipabd-lower'
  | 'hipadd-setup'
  | 'hipadd-lift'
  | 'hipadd-lower'
  | 'tibraise-setup'
  | 'tibraise-top'
  | 'tibraise-lower';

export type Wave3VectorPoseKey =
  | 'catcow-neutral'
  | 'catcow-cat'
  | 'catcow-cow'
  | 'wgs-lunge'
  | 'wgs-elbow'
  | 'wgs-rotate'
  | 'bandpull-setup'
  | 'bandpull-pull'
  | 'bandpull-return'
  | 'bandpass-front'
  | 'bandpass-overhead'
  | 'bandpass-back'
  | 'doorchest-setup'
  | 'doorchest-lean'
  | 'doorchest-cue'
  | 'seatham-setup'
  | 'seatham-hinge'
  | 'seatham-cue'
  | 'jjack-start'
  | 'jjack-open'
  | 'jjack-land'
  | 'mclimber-plank'
  | 'mclimber-drive'
  | 'mclimber-switch'
  | 'downdog-table'
  | 'downdog-press'
  | 'downdog-align'
  | 'childpose-kneel'
  | 'childpose-reach'
  | 'childpose-breathe'
  | 'kbgoblet-setup'
  | 'kbgoblet-bottom'
  | 'kbgoblet-drive'
  | 'kbswing-hike'
  | 'kbswing-snap'
  | 'kbswing-float'
  | 'smithsq-setup'
  | 'smithsq-bottom'
  | 'smithsq-drive'
  | 'smithincl-setup'
  | 'smithincl-bottom'
  | 'smithincl-press';

export type VectorPoseKey =
  | 'pushup-setup'
  | 'pushup-bottom'
  | 'pushup-press'
  | 'row-setup'
  | 'row-pull'
  | 'row-lower'
  | 'squat-setup'
  | 'squat-bottom'
  | 'squat-drive'
  | 'bench-setup'
  | 'bench-bottom'
  | 'bench-press'
  | 'pulldown-setup'
  | 'pulldown-pull'
  | 'pulldown-return'
  | 'ohp-setup'
  | 'ohp-mid'
  | 'ohp-lockout'
  | 'latraise-setup'
  | 'latraise-top'
  | 'latraise-lower'
  | 'deadbug-setup'
  | 'deadbug-reach'
  | 'deadbug-return'
  | 'standcalf-stretch'
  | 'standcalf-top'
  | 'standcalf-lower'
  | 'seatcalf-stretch'
  | 'seatcalf-top'
  | 'seatcalf-lower'
  | 'bicepcurl-setup'
  | 'bicepcurl-mid'
  | 'bicepcurl-top'
  | 'hammer-setup'
  | 'hammer-mid'
  | 'hammer-top'
  | 'pushdown-setup'
  | 'pushdown-press'
  | 'pushdown-return'
  | 'ohtricep-setup'
  | 'ohtricep-stretch'
  | 'ohtricep-press'
  | 'deadhang-grip'
  | 'deadhang-hang'
  | 'deadhang-release'
  | 'wristcurl-stretch'
  | 'wristcurl-curl'
  | 'wristcurl-lower'
  | 'plank-setup'
  | 'plank-hold'
  | 'plank-cue'
  | 'birddog-setup'
  | 'birddog-reach'
  | 'birddog-return'
  | 'backext-setup'
  | 'backext-hinge'
  | 'backext-top'
  | 'bridge-setup'
  | 'bridge-lift'
  | 'bridge-lower'
  | 'hipthrust-setup'
  | 'hipthrust-top'
  | 'hipthrust-lower'
  | 'revlunge-setup'
  | 'revlunge-bottom'
  | 'revlunge-drive'
  | 'rdl-setup'
  | 'rdl-hinge'
  | 'rdl-stand'
  | 'legcurl-setup'
  | 'legcurl-curl'
  | 'legcurl-lower'
  | Wave2VectorPoseKey
  | Wave3VectorPoseKey;

export interface VectorFrameSpec {
  id: string;
  phaseLabel: string;
  cueCaption: string;
  svgComponentKey: VectorPoseKey;
}

export interface ExerciseFormGuide {
  summary: string;
  steps: { title: string; instruction: string }[];
  properFormChecklist: {
    category: 'Alignment' | 'Grip' | 'Stance' | 'Bracing' | 'Breathing' | 'ROM';
    cue: string;
  }[];
  commonMistakes: { mistake: string; whyItMatters: string; fix: string }[];
  safetyNotes: string[];
  easierVariant: string;
  harderVariant?: string;
}

export interface Exercise {
  slug: string;
  name: string;
  altNames: string[];
  category: ExerciseCategory;
  secondaryCategories?: ExerciseCategory[];
  timingMode?: TimingMode;
  holdProfile?: HoldProfile;
  intervalProfile?: IntervalProfile;
  primaryMuscle: MuscleId;
  bodyViews: BodyView[];
  equipment: Equipment;
  difficulty: Difficulty;
  mechanic: Mechanic;
  force: ForceType;
  grip: string;
  starterPrescription: string;
  tempo: {
    eccentric: number;
    bottomPause: number;
    concentric: number;
    topPause: number;
  };
  breathing: string;
  activations: MuscleActivation[];
  vectorFrames: VectorFrameSpec[];
  anatomyImage: {
    src: string;
    alt: string;
    aspectRatio: '16/10';
    cameraAngle: string;
    status?: 'ready' | 'pending';
  };
  formGuide: ExerciseFormGuide;
  relatedSlugs: string[];
  sources: { title: string; url: string }[];
  reviewedAt: string;
}
