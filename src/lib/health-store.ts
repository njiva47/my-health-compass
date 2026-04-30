// Local storage data layer for health tracking
import { format } from "date-fns";

export type HealthEntry = {
  date: string; // YYYY-MM-DD
  sleepHours: number;
  waterGlasses: number;
  steps: number;
  exerciseMinutes: number;
  mood: "calm" | "scattered" | "foggy";
  weight?: number;
  notes?: string;
};

export type PlanningTask = {
  id: string;
  date: string;
  time: string;
  title: string;
  category: "movement" | "nourish" | "rest" | "mind";
  done: boolean;
};

export type UserProfile = {
  name: string;
  age: number;
  height: number; // cm
  weightGoal: number; // kg
  sleepGoal: number; // hours
  waterGoal: number; // glasses
  stepsGoal: number;
};

const ENTRIES_KEY = "health.entries";
const TASKS_KEY = "health.tasks";
const PROFILE_KEY = "health.profile";

export const todayStr = () => format(new Date(), "yyyy-MM-dd");

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("health:update"));
}

export const defaultProfile: UserProfile = {
  name: "Vous",
  age: 30,
  height: 170,
  weightGoal: 70,
  sleepGoal: 8,
  waterGoal: 8,
  stepsGoal: 8000,
};

export function getProfile(): UserProfile {
  return read(PROFILE_KEY, defaultProfile);
}
export function saveProfile(p: UserProfile) {
  write(PROFILE_KEY, p);
}

export function getEntries(): HealthEntry[] {
  return read<HealthEntry[]>(ENTRIES_KEY, []);
}
export function saveEntry(entry: HealthEntry) {
  const all = getEntries().filter((e) => e.date !== entry.date);
  all.push(entry);
  all.sort((a, b) => a.date.localeCompare(b.date));
  write(ENTRIES_KEY, all);
}
export function getEntry(date: string): HealthEntry | undefined {
  return getEntries().find((e) => e.date === date);
}

export function getTasks(): PlanningTask[] {
  return read<PlanningTask[]>(TASKS_KEY, []);
}
export function saveTask(task: PlanningTask) {
  const all = getTasks().filter((t) => t.id !== task.id);
  all.push(task);
  write(TASKS_KEY, all);
}
export function deleteTask(id: string) {
  write(TASKS_KEY, getTasks().filter((t) => t.id !== id));
}
export function toggleTask(id: string) {
  const all = getTasks().map((t) =>
    t.id === id ? { ...t, done: !t.done } : t
  );
  write(TASKS_KEY, all);
}

// Suggestions based on entries
export function generateSuggestions(
  entry: HealthEntry | undefined,
  profile: UserProfile
): { title: string; body: string; tone: "sage" | "terra" | "sun" }[] {
  const out: { title: string; body: string; tone: "sage" | "terra" | "sun" }[] = [];
  if (!entry) {
    out.push({
      title: "Commencez par une réflexion",
      body: "Enregistrez vos premières données du jour pour recevoir des suggestions personnalisées.",
      tone: "sage",
    });
    return out;
  }
  if (entry.sleepHours < profile.sleepGoal - 1) {
    out.push({
      title: "Le sommeil mérite priorité",
      body: `Vous avez dormi ${entry.sleepHours}h, votre objectif est ${profile.sleepGoal}h. Essayez de réduire la lumière bleue 1h avant le coucher.`,
      tone: "sage",
    });
  }
  if (entry.waterGlasses < profile.waterGoal - 2) {
    out.push({
      title: "Hydratation à reconstituer",
      body: `${entry.waterGlasses} verres aujourd'hui. Posez un verre d'eau près de vous comme rappel doux.`,
      tone: "terra",
    });
  }
  if (entry.steps < profile.stepsGoal / 2) {
    out.push({
      title: "Le mouvement appelle",
      body: "Une marche de 15 minutes peut transformer votre énergie. Pas de précipitation.",
      tone: "sun",
    });
  }
  if (entry.mood === "foggy") {
    out.push({
      title: "Brouillard interne",
      body: "Considérez une pause de 10 minutes sans écran. Respirez lentement, observez la lumière autour de vous.",
      tone: "sage",
    });
  }
  if (out.length === 0) {
    out.push({
      title: "Votre rythme est aligné",
      body: "Vos indicateurs sont équilibrés aujourd'hui. Continuez à écouter votre corps.",
      tone: "sage",
    });
  }
  return out;
}
