import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useHealthData } from "@/hooks/use-health-data";
import { getProfile, saveProfile, UserProfile } from "@/lib/health-store";

export const Route = createFileRoute("/profil")({
  head: () => ({
    meta: [
      { title: "Profil — Suivi de santé" },
      {
        name: "description",
        content: "Ajustez vos objectifs personnels pour un suivi qui vous ressemble.",
      },
      { property: "og:title", content: "Votre sanctuaire" },
      {
        property: "og:description",
        content: "Personnalisez vos objectifs de santé.",
      },
    ],
  }),
  component: ProfilPage,
});

function ProfilPage() {
  const profile = useHealthData(getProfile);
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setDraft(profile);
  }, [profile.name, profile.age]);

  const update = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setSaved(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    saveProfile(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="p-8 md:p-16 lg:p-24 max-w-3xl mx-auto flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <p className="text-ink-400 text-sm tracking-wide uppercase">Sanctuaire</p>
        <h1 className="text-4xl md:text-5xl text-ink-900 text-balance">
          Ajustez vos repères.
        </h1>
        <p className="text-ink-600 max-w-xl">
          Vos objectifs guident les suggestions, sans jamais devenir un poids.
        </p>
      </header>

      <form onSubmit={submit} className="bg-clay-50 rounded-[2.5rem] p-8 md:p-12 flex flex-col gap-8">
        <Section title="À propos de vous">
          <TextField
            label="Nom ou pseudonyme"
            value={draft.name}
            onChange={(v) => update("name", v)}
          />
          <div className="grid grid-cols-2 gap-4">
            <NumField
              label="Âge"
              unit="ans"
              value={draft.age}
              onChange={(v) => update("age", v)}
            />
            <NumField
              label="Taille"
              unit="cm"
              value={draft.height}
              onChange={(v) => update("height", v)}
            />
          </div>
        </Section>

        <Section title="Objectifs quotidiens">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NumField
              label="Sommeil"
              unit="heures"
              step={0.5}
              value={draft.sleepGoal}
              onChange={(v) => update("sleepGoal", v)}
            />
            <NumField
              label="Hydratation"
              unit="verres"
              value={draft.waterGoal}
              onChange={(v) => update("waterGoal", v)}
            />
            <NumField
              label="Pas"
              unit="pas"
              step={500}
              value={draft.stepsGoal}
              onChange={(v) => update("stepsGoal", v)}
            />
            <NumField
              label="Poids cible"
              unit="kg"
              step={0.5}
              value={draft.weightGoal}
              onChange={(v) => update("weightGoal", v)}
            />
          </div>
        </Section>

        <button
          type="submit"
          className="self-end bg-ink-900 text-clay-50 px-8 py-4 rounded-2xl text-sm hover:bg-ink-600 transition-colors"
        >
          {saved ? "Enregistré ✓" : "Enregistrer"}
        </button>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-serif text-xl tracking-tight border-b border-clay-200 pb-3">
        {title}
      </h3>
      {children}
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm text-ink-600">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-clay-100 border-none rounded-2xl px-5 py-3 text-ink-900 focus:ring-1 focus:ring-sage-base focus:outline-none"
      />
    </label>
  );
}

function NumField({
  label,
  unit,
  value,
  step = 1,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm text-ink-600">{label}</span>
      <div className="flex items-center bg-clay-100 rounded-2xl px-5 py-3">
        <input
          type="number"
          value={value}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
          className="bg-transparent flex-1 text-ink-900 font-serif text-xl tabular-nums focus:outline-none w-full"
        />
        <span className="text-sm text-ink-400 ml-2">{unit}</span>
      </div>
    </label>
  );
}
