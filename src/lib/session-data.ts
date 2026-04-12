// ── Session Data: types, packages, steps, moods, level generation ──

export type PackageId = 'anchor' | 'earned-moment' | 'lighter-you';
export type StepId = 'mood' | 'breathwork' | 'breath-watching' | 'eft' | 'journal';

export interface BreathPattern {
  name: string;
  inhale: number;   // seconds
  holdIn: number;
  exhale: number;
  holdOut: number;
  cycles: number;
}

export interface PackageDef {
  id: PackageId;
  label: string;
  icon: string;
  color: string;
  breath: BreathPattern;
  breathInstruction?: string;
  eftPrompt: string;
  eftFirstPerson: string;
  eftSensory: string[];
  journalQ3: string;
}

export interface LevelNode {
  level: number;
  packageId: PackageId;
  state: 'completed' | 'current' | 'locked';
}

export interface StepDef {
  id: StepId;
  label: string;
  icon: string;
  duration: number; // seconds
}

// ── 5-step session flow ──
export const STEPS: StepDef[] = [
  { id: 'mood',            label: 'Mood Check-in',    icon: 'mood',              duration: 10 },
  { id: 'breathwork',      label: 'Breathwork',       icon: 'air',               duration: 80 },
  { id: 'breath-watching', label: 'Breath Watching',  icon: 'self_improvement',  duration: 80 },
  { id: 'eft',             label: 'EFT Visualization',icon: 'visibility',        duration: 90 },
  { id: 'journal',         label: 'Micro-Journal',    icon: 'edit_note',         duration: 60 },
];

// ── 3 session packages with strict future-oriented EFT prompts ──
export const PACKAGES: Record<PackageId, PackageDef> = {
  anchor: {
    id: 'anchor',
    label: 'The Anchor',
    icon: 'anchor',
    color: 'primary',
    breath: {
      name: 'Cyclic Sighing',
      inhale: 4,
      holdIn: 0,
      exhale: 6,
      holdOut: 2,
      cycles: 7,
    },
    eftPrompt:
      'You are standing on solid ground six months from now. The earth beneath your feet is warm and unmovable. Your posture is upright. Your breath is slow and steady. Roots extend from the soles of your feet deep into the earth, anchoring you completely. You feel stable, grounded, unshakable. This is your place. Nothing can move you from here.',
    eftFirstPerson:
      'I am standing on solid ground six months from now. The earth beneath my feet is warm and unmovable. My posture is upright. My breath is slow and steady. Roots extend from the soles of my feet deep into the earth, anchoring me completely. I feel stable, grounded, unshakable. This is my place. Nothing can move me from here.',
    eftSensory: [
      'What does the ground feel like beneath your feet?',
      'What temperature is the air around your ankles?',
      'What color are the roots you see?',
    ],
    journalQ3: 'What is one thing keeping me grounded right now?',
  },
  'earned-moment': {
    id: 'earned-moment',
    label: 'The Earned Moment',
    icon: 'emoji_events',
    color: 'tertiary',
    breath: {
      name: 'Box Breathing',
      inhale: 4,
      holdIn: 4,
      exhale: 4,
      holdOut: 4,
      cycles: 5,
    },
    eftPrompt:
      'You are standing one year from now in a moment you have truly earned. The work is behind you and the result is real. You feel a quiet warmth spreading through your chest — not pride for show, but the deep knowledge that you did this. Your shoulders are relaxed. A small, genuine smile rests on your face without effort.',
    eftFirstPerson:
      'I am standing one year from now in a moment I have truly earned. The work is behind me and the result is real. I feel a quiet warmth spreading through my chest — not pride for show, but the deep knowledge that I did this. My shoulders are relaxed. A small, genuine smile rests on my face without effort.',
    eftSensory: [
      'Where in your body do you feel the pride?',
      'What sounds surround you in that future moment?',
      'What is the light like around you?',
    ],
    journalQ3: 'What is one thing I have earned that I have not fully acknowledged?',
  },
  'lighter-you': {
    id: 'lighter-you',
    label: 'The Lighter You',
    icon: 'wb_sunny',
    color: 'secondary',
    breath: {
      name: 'Diaphragmatic Breathing',
      inhale: 4,
      holdIn: 0,
      exhale: 7,
      holdOut: 2,
      cycles: 6,
    },
    breathInstruction:
      'Keep one hand on your chest and the other on your belly. The goal is to make your belly rise and fall with each breath while keeping your chest still.',
    eftPrompt:
      'You are walking freely in the near future. Every burden you carry today — the doubt, the tension, the heaviness in your shoulders — has been set down. Your body feels light. Your stride is easy and unhurried. With each step, something lifts. You are becoming lighter, freer, more yourself than you have been in years.',
    eftFirstPerson:
      'I am walking freely in the near future. Every burden I carry today — the doubt, the tension, the heaviness in my shoulders — has been set down. My body feels light. My stride is easy and unhurried. With each step, something lifts. I am becoming lighter, freer, more myself than I have been in years.',
    eftSensory: [
      'What did the weight feel like before you set it down?',
      'What do your shoulders feel like now?',
      'What does the air smell like around you?',
    ],
    journalQ3: 'What is one thing I can let go of today?',
  },
};

// ── Package cycle order ──
const PACKAGE_CYCLE: PackageId[] = ['anchor', 'earned-moment', 'lighter-you'];

// ── Generate 30 levels cycling through packages ──
export function generateLevels(completedCount: number): LevelNode[] {
  return Array.from({ length: 30 }, (_, i) => ({
    level: i + 1,
    packageId: PACKAGE_CYCLE[i % 3],
    state:
      i < completedCount
        ? 'completed' as const
        : i === completedCount
          ? 'current' as const
          : 'locked' as const,
  }));
}
