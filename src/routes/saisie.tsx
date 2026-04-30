import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { useHealthData } from "@/hooks/use-health-data";
import { getEntry, saveEntry, todayStr, HealthEntry } from "@/lib/health-store";

export const Route = createFileRoute("/saisie")({
  head: () => ({
    meta: [
      { title: "Saisie du jour — Suivi de santé" },
      {
        name: "description",
        content: "Capturez la texture de votre journée : sommeil, hydratation, mouvement, humeur.",
      },
      { property: "og:title", content: "Réflexion du jour" },
      {
        property: "og:description",
        content: "Posez vos données du jour, en douceur.",
      },
    ],
  }),
  component: SaisiePage,
});

const moods: { key: HealthEntry["mood"]; label: string; bg: string }[] = [
  { key: "calm", label: "Clair & calme", bg: "bg-sage-light" },
  { key: "scattered", label: "Lumière dispersée", bg: "bg-terra-light" },
  { key: "foggy", label: "Brouillard dense", bg: "bg-clay-300" },
];

function SaisiePage() {
  const navigate = useNavigate();
  const today = todayStr();
  const existing = useHealthData(() => getEntry(today));

  const [sleepHours, setSleep] = useState(existing?.sleepHours ?? 7.5);
  const [waterGlasses, setWater] = useState(existing?.waterGlasses ?? 4);
  const [steps, setSteps] = useState(existing?.steps ?? 0);
  const [exerciseMinutes, setExercise] = useState(existing?.exerciseMinutes ?? 0);
  const [weight, setWeight] = useState<number | undefined>(existing?.weight);
  const [mood, setMood] = useState<HealthEntry["mood"]>(existing?.mood ?? "calm");
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (existing) {
      setSleep(existing.sleepHours);
      setWater(existing.waterGlasses);
      setSteps(existing.steps);
      setExercise(existing.exerciseMinutes);
      setWeight(existing.weight);
      setMood(existing.mood);
      setNotes(existing.notes ?? "");
    }
  }, [existing?.date]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    saveEntry({
      date: today,
      sleepHours,
      waterGlasses,
      steps,
      exerciseMinutes,
      weight,
      mood,
      notes: notes.trim() || undefined,
    });
    setSaved(true);
    setTimeout(() => navigate({ to: "/" }), 800);
  };

  return (
    <div className="p-8 md:p-16 lg:p-24 max-w-3xl mx-auto flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <p className="text-ink-400 text-sm tracking-wide uppercase">
          {format(parseISO(today), "EEEE d MMMM", { locale: fr })}
        </p>
        <h1 className="text-4xl md:text-5xl text-ink-900 text-balance">
          Réflexion du jour.
        </h1>
        <p className="text-ink-600 max-w-xl">
          Pause et capturez la texture de votre journée. Chaque entrée est une trace, pas un jugement.
        </p>
      </header>

      <form onSubmit={submit} className="bg-clay-50 rounded-[2.5rem] p-8 md:p-12 flex flex-col gap-10">
        {/* Mood */}
        <Field label="Météo intérieure">
          <div className="flex flex-wrap gap-3">
            {moods.map((m) => (
              <button
                type="button"
                key={m.key}
                onClick={() => setMood(m.key)}
                className={
                  "px-5 py-2.5 rounded-full border text-sm transition-all " +
                  (mood === m.key
                    ? m.bg + " border-ink-400 text-ink-900"
                    : "bg-transparent border-clay-200 text-ink-600 hover:border-clay-300")
                }
              >
                {m.label}
              </button>
            ))}
          </div>
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <NumberField
            label="Sommeil"
            unit="heures"
            value={sleepHours}
            step={0.5}
            min={0}
            max={16}
            onChange={setSleep}
          />
          <NumberField
            label="Hydratation"
            unit="verres"
            value={waterGlasses}
            step={1}
            min={0}
            max={20}
            onChange={(v) => setWater(Math.round(v))}
          />
          <NumberField
            label="Pas"
            unit="pas"
            value={steps}
            step={500}
            min={0}
            max={50000}
            onChange={(v) => setSteps(Math.round(v))}
          />
          <NumberField
            label="Exercice"
            unit="minutes"
            value={exerciseMinutes}
            step={5}
            min={0}
            max={300}
            onChange={(v) => setExercise(Math.round(v))}
          />
          <NumberField
            label="Poids (optionnel)"
            unit="kg"
            value={weight ?? 0}
            step={0.1}
            min={0}
            max={300}
            onChange={(v) => setWeight(v === 0 ? undefined : v)}
          />
        </div>

        <Field label="Flux de pensées (optionnel)">
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Laissez-les couler ici..."
            className="w-full bg-clay-100 border-none rounded-2xl p-5 text-ink-900 placeholder:text-ink-400 focus:ring-1 focus:ring-sage-base focus:outline-none resize-none"
          />
        </Field>

        <button
          type="submit"
          className="self-end bg-ink-900 text-clay-50 px-8 py-4 rounded-2xl text-sm hover:bg-ink-600 transition-colors disabled:opacity-50"
          disabled={saved}
        >
          {saved ? "Enregistré ✓" : "Planter cette réflexion"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm text-ink-600">{label}</span>
      {children}
    </div>
  );
}

function NumberField({
  label,
  unit,
  value,
  step,
  min,
  max,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  step: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <Field label={label}>
      <div className="flex items-center gap-3 bg-clay-100 rounded-2xl p-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - step))}
          className="size-10 rounded-full bg-clay-50 hover:bg-clay-200 transition-colors text-ink-600"
        >
          −
        </button>
        <div className="flex-1 text-center">
          <span className="font-serif text-2xl tabular-nums">
            {Number.isInteger(value) ? value : value.toFixed(1)}
          </span>
          <span className="text-sm text-ink-400 ml-2">{unit}</span>
        </div>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + step))}
          className="size-10 rounded-full bg-clay-50 hover:bg-clay-200 transition-colors text-ink-600"
        >
          +
        </button>
      </div>
    </Field>
  );
}
