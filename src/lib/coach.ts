export type Energy = "low" | "medium" | "high";

export interface CoachRequest {
  task: string;
  energy: Energy;
  availableMinutes: number;
}

export interface FocusSession {
  task: string;
  energy: Energy;
  focusMinutes: number;
  breakMinutes: number;
  rounds: number;
  totalMinutes: number;
  steps: string[];
  tip: string;
}

const ENERGY_PROFILE: Record<Energy, { focus: number; brk: number }> = {
  low: { focus: 15, brk: 5 },
  medium: { focus: 25, brk: 5 },
  high: { focus: 45, brk: 10 },
};

const TIPS: string[] = [
  "Body-double the task: tell someone (or a rubber duck) exactly what you'll do next.",
  "Shrink the first step until it feels almost too easy, then start there.",
  "Put your phone in another room. Friction beats willpower.",
  "Name the finish line out loud so your brain knows when it can stop.",
  "If you stall, set a 2-minute timer and just open the file. Momentum follows action.",
  "Reward the effort, not the outcome. Finishing a round is a win.",
  "Write down every intrusive thought on a scratchpad and return to it later.",
];

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function isEnergy(value: unknown): value is Energy {
  return value === "low" || value === "medium" || value === "high";
}

export function buildSession(req: CoachRequest): FocusSession {
  const task = req.task.trim();
  const energy: Energy = isEnergy(req.energy) ? req.energy : "medium";
  const available = clamp(
    Number.isFinite(req.availableMinutes) ? Math.round(req.availableMinutes) : 60,
    15,
    240,
  );

  const { focus, brk } = ENERGY_PROFILE[energy];
  const perRound = focus + brk;
  const rounds = clamp(Math.floor(available / perRound), 1, 6);
  const totalMinutes = rounds * perRound;

  const label = task.length > 0 ? task : "your task";
  const steps = [
    "Clear the desk, close extra tabs, and silence notifications.",
    `Write the single next physical action for "${label}".`,
    `Start a ${focus}-minute timer and work only on that one action.`,
    `Take a ${brk}-minute break — stand up, drink water, look away from the screen.`,
    rounds > 1
      ? `Repeat for ${rounds} rounds, then review what you finished.`
      : "After the round, review what you finished and pick the next win.",
  ];

  const tip = TIPS[hash(`${label}:${energy}`) % TIPS.length];

  return {
    task: label,
    energy,
    focusMinutes: focus,
    breakMinutes: brk,
    rounds,
    totalMinutes,
    steps,
    tip,
  };
}
