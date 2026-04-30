import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { format, subDays, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";
import { useHealthData } from "@/hooks/use-health-data";
import {
  generateSuggestions,
  getEntries,
  getEntry,
  getProfile,
  todayStr,
} from "@/lib/health-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aujourd'hui — Suivi de santé" },
      {
        name: "description",
        content:
          "Tableau de bord doux : votre repos, hydratation, mouvement et suggestions du jour.",
      },
      { property: "og:title", content: "Aujourd'hui — Suivi de santé" },
      {
        property: "og:description",
        content: "Vos rythmes de santé, en douceur.",
      },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const entries = useHealthData(getEntries);
  const profile = useHealthData(getProfile);
  const today = todayStr();
  const todayEntry = useMemo(
    () => entries.find((e) => e.date === today),
    [entries, today]
  );

  const last7 = useMemo(() => {
    const days: { date: string; label: string; sleep: number; water: number; steps: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = format(subDays(new Date(), i), "yyyy-MM-dd");
      const e = entries.find((x) => x.date === d);
      days.push({
        date: d,
        label: format(parseISO(d), "EEE", { locale: fr }),
        sleep: e?.sleepHours ?? 0,
        water: e?.waterGlasses ?? 0,
        steps: e?.steps ?? 0,
      });
    }
    return days;
  }, [entries]);

  const suggestions = generateSuggestions(todayEntry, profile);

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Lumière du matin";
    if (h < 18) return "Cœur de la journée";
    return "Lumière du soir";
  })();

  return (
    <div className="p-8 md:p-16 lg:p-24 max-w-6xl mx-auto flex flex-col gap-16">
      <header className="flex flex-col gap-4">
        <p className="text-ink-400 text-sm tracking-wide uppercase">
          {greeting} · {format(new Date(), "EEEE d MMMM", { locale: fr })}
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl text-ink-900 text-balance">
          {todayEntry
            ? "Votre énergie s'installe doucement aujourd'hui."
            : "Bonjour. Prenez un instant pour écouter votre corps."}
        </h1>
      </header>

      {/* Soft overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <OverviewCard
          tone="sage"
          label="Repos"
          value={todayEntry ? `${todayEntry.sleepHours}h` : "—"}
          hint={`Objectif ${profile.sleepGoal}h`}
        />
        <OverviewCard
          tone="terra"
          label="Hydratation"
          value={todayEntry ? `${todayEntry.waterGlasses} verres` : "—"}
          hint={`Objectif ${profile.waterGoal} verres`}
        />
        <OverviewCard
          tone="sun"
          label="Mouvement"
          value={todayEntry ? `${todayEntry.steps.toLocaleString("fr")} pas` : "—"}
          hint={`Objectif ${profile.stepsGoal.toLocaleString("fr")}`}
        />
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Repos sur 7 jours" subtitle="heures de sommeil">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={last7} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="var(--clay-200)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" stroke="var(--ink-400)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--ink-400)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "var(--clay-50)",
                  border: "1px solid var(--clay-200)",
                  borderRadius: 12,
                  fontFamily: "var(--font-sans)",
                }}
              />
              <Line
                type="monotone"
                dataKey="sleep"
                stroke="var(--sage-base)"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "var(--sage-base)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Hydratation & pas" subtitle="rythme de la semaine">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={last7} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="var(--clay-200)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" stroke="var(--ink-400)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--ink-400)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "var(--clay-50)",
                  border: "1px solid var(--clay-200)",
                  borderRadius: 12,
                }}
              />
              <Bar dataKey="water" fill="var(--terra-base)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>

      {/* Suggestions */}
      <section className="flex flex-col gap-6">
        <h3 className="text-2xl tracking-tight border-b border-clay-200 pb-4">
          Suggestions douces
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suggestions.map((s, i) => (
            <SuggestionCard key={i} {...s} />
          ))}
        </div>
      </section>
    </div>
  );
}

function OverviewCard({
  tone,
  label,
  value,
  hint,
}: {
  tone: "sage" | "terra" | "sun";
  label: string;
  value: string;
  hint: string;
}) {
  const bg =
    tone === "sage"
      ? "bg-sage-light/50"
      : tone === "terra"
      ? "bg-terra-light/60"
      : "bg-sun-light/60";
  return (
    <div
      className={
        bg +
        " rounded-[2rem] p-8 flex flex-col gap-8 transition-shadow hover:shadow-[0_8px_30px_rgb(44,40,37,0.06)]"
      }
    >
      <div className="flex justify-between items-start">
        <h2 className="font-serif text-xl tracking-tight">{label}</h2>
        <span className="text-ink-400 text-xl">∗</span>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-3xl font-serif tabular-nums tracking-tight">{value}</p>
        <p className="text-sm text-ink-600">{hint}</p>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-clay-50 rounded-[2rem] p-6 md:p-8">
      <div className="mb-4">
        <h3 className="font-serif text-xl tracking-tight">{title}</h3>
        <p className="text-sm text-ink-600">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function SuggestionCard({
  title,
  body,
  tone,
}: {
  title: string;
  body: string;
  tone: "sage" | "terra" | "sun";
}) {
  const bg =
    tone === "sage"
      ? "bg-sage-light/40"
      : tone === "terra"
      ? "bg-terra-light/50"
      : "bg-sun-light/50";
  return (
    <div className={bg + " rounded-[1.5rem] p-6 flex flex-col gap-3"}>
      <h4 className="font-serif text-lg tracking-tight">{title}</h4>
      <p className="text-sm text-ink-600 leading-relaxed">{body}</p>
    </div>
  );
}
