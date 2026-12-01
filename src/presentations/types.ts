export type AudienceType = 'colleges' | 'orgs';

export type BackgroundId =
  | 'academic-lab'
  | 'faculty-studio'
  | 'dean-office'
  | 'campus-horizon'
  | 'org-war-room'
  | 'hiring-desk'
  | 'executive-boardroom'
  | 'connected-network';

export type CharacterId =
  | 'aarav'
  | 'prof-sen'
  | 'dean-rao'
  | 'maya'
  | 'karan'
  | 'rohan';

export type CharacterPose =
  | 'typing'
  | 'frustrated'
  | 'inspired'
  | 'presenting'
  | 'observing'
  | 'pointing'
  | 'approving'
  | 'thinking'
  | 'confident'
  | 'handshake';

export type ObjectId =
  | 'workstation-desk'
  | 'dual-monitor'
  | 'open-laptop'
  | 'paper-chaos'
  | 'hologram-hub'
  | 'server-rack';

export type ProductDemoId =
  | 'apex-disconnected-panels'
  | 'apex-overview'
  | 'apex-student-workflow'
  | 'apex-roles-hub'
  | 'apex-skill-passport'
  | 'apex-comparison'
  | 'apex-curriculum-fit'
  | 'apex-pilot-roadmap'
  | 'apex-outcomes-trio'
  | 'apex-org-overview'
  | 'apex-org-skill-evidence'
  | 'apex-org-assessment'
  | 'apex-org-privacy-control'
  | 'apex-org-comparison'
  | 'apex-org-engagement-roadmap'
  | 'apex-org-outcomes'
  | 'moto-eval-terminal'
  | 'moto-ecosystem-grid'
  | 'moto-3stage-loop'
  | 'moto-faculty-matrix'
  | 'moto-learning-pathways'
  | 'moto-skill-passport'
  | 'moto-privacy-gateway'
  | 'moto-campus-onboarding'
  | 'moto-candidate-discovery'
  | 'moto-evidence-vault'
  | 'moto-hiring-pipeline'
  | 'moto-scale-modes';

export type SoundCue =
  | 'intro'
  | 'slide'
  | 'panel'
  | 'impact'
  | 'uiActivate'
  | 'chime';

export type TransitionStyle =
  | 'continuous'
  | 'ink-wipe'
  | 'gold-shutter'
  | 'zoom-focus'
  | 'zoom-out';

export type EnterDirection = 'left' | 'right' | 'bottom' | 'top';
export type ExitDirection = 'left' | 'right' | 'bottom' | 'top';
export type LifecyclePhase = 'IDLE' | 'PREPARING' | 'TRANSITIONING' | 'ACTIVATING';
export type TransitionStrategy =
  | 'initial-entrance'
  | 'preserve-and-evolve'
  | 'preserve-and-transform'
  | 'coordinated-scene-change';

export interface LayerTransform {
  x?: number; // percentage offset from natural anchor (-100 to 100)
  y?: number; // percentage offset
  scale?: number;
  opacity?: number;
  rotate?: number;
}

export interface CharacterState {
  id: CharacterId;
  name: string;
  role: string;
  pose: CharacterPose;
  facing?: 'left' | 'right';
  visible: boolean;
  /** Position in stage percentage (0-100) */
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  highlight?: boolean;
  enterFrom?: EnterDirection;
  exitTo?: ExitDirection;
}

export interface ObjectState {
  id: ObjectId;
  visible: boolean;
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  active?: boolean;
  enterFrom?: EnterDirection;
  exitTo?: ExitDirection;
}

export interface DialogueAnimationConfig {
  /** Seconds for tail-anchored entrance (default 0.28) */
  entranceDuration?: number;
  /** Milliseconds per typed character (default 34) */
  typingSpeed?: number;
  /** Optional seconds to remain in READING state before dismissal */
  readingDuration?: number;
  /** Seconds for shrink-to-character exit animation (default 0.34) */
  dismissalDuration?: number;
}

export interface DialogueBubbleConfig {
  id: string;
  speaker: string;
  /** Character rig ID synced with this bubble for speaker highlight and shrink target */
  characterId?: CharacterId;
  text: string;
  /** Anchor position on stage (%) */
  x: number;
  y: number;
  tailDirection?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right' | 'none';
  variant?: 'speech' | 'thought' | 'system';
  delay?: number;
  dismissal?: 'shrink-to-character';
  animation?: DialogueAnimationConfig;
}

export interface MangaEffectConfig {
  speedLines?: boolean;
  speedLinesIntensity?: number;
  impactBurst?: { x: number; y: number; label?: string };
  goldThreads?: boolean;
  halftone?: boolean;
  dimScene?: number; // 0 to 0.85 darkness over background/characters when UI zooms in
}

export interface ProductDemoConfig {
  id: ProductDemoId;
  /** Display mode: embedded inside screen or zoomed to center stage */
  mode: 'zoomed-focus' | 'side-panel' | 'floating-overlay';
  title?: string;
  highlightKey?: string;
  interactiveHint?: string;
  /** Object whose screen/projection transforms into this product demonstration */
  transformFromObjectId?: ObjectId;
}

export interface KeyStatBadge {
  label: string;
  value: string;
}

export interface SlideConfig {
  id: string;
  number: number;
  actLabel: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  sceneGroup: string;
  background: BackgroundId;
  camera?: LayerTransform;
  transitionIn: TransitionStyle;
  soundCue: SoundCue;
  characters: CharacterState[];
  objects: ObjectState[];
  effects: MangaEffectConfig;
  dialogues: DialogueBubbleConfig[];
  narration?: {
    tag: string;
    text: string;
  };
  productDemo?: ProductDemoConfig;
  keyPoints?: string[];
  stats?: KeyStatBadge[];
  isClosingSlide?: boolean;
  ctaConfig?: {
    primaryLabel: string;
    primaryType: 'college' | 'business' | 'startup' | 'enterprise';
    secondaryLabel: string;
    secondaryRoute: 'for-colleges' | 'for-orgs';
  };
}

export interface PresentationConfig {
  id: AudienceType;
  route: '/for-colleges' | '/for-orgs';
  brandTag: string;
  title: string;
  subtitle: string;
  introSummary: string;
  audienceBadges: string[];
  accentTagline: string;
  slides: SlideConfig[];
}
