import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { format, addDays, subDays, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { useHealthData } from "@/hooks/use-health-data";
import {
  deleteTask,
  getTasks,
  PlanningTask,
  saveTask,
  todayStr,
  toggleTask,
} from "@/lib/health-store";

export const Route = createFileRoute("/planning")({
  head: () => ({
    meta: [
      { title: "Planning — Suivi de santé" },
      {
        name: "description",
        content:
          "Composez votre journée avec douceur : mouvement, repos, nourriture, esprit.",
      },
      { property: "og:title", content: "Planning quotidien" },
      {
        property: "og:description",
        content: "Un rythme apaisé, organisé sans pression.",
      },
    ],
  }),
  component: PlanningPage,
});

const categories: {
  key: PlanningTask["category"];
  label: string;
  bg: string;
}[] = [
  { key: "movement", label: "Mouvement", bg: "bg-sun-light" },
  { key: "nourish", label: "Nourrir", bg: "bg-terra-light" },
  { key: "rest", label: "Repos", bg: "bg-sage-light" },
  { key: "mind", label: "Esprit", bg: "bg-clay-200" },
];

function PlanningPage() {
  const [date, setDate] = useState(todayStr());
  const tasks = useHealthData(getTasks);
  const dayTasks = tasks
    .filter((t) => t.date === date)
    .sort((a, b) => a.time.localeCompare(b.time));

  const [time, setTime] = useState("08:00");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<PlanningTask["category"]>("movement");

  const add = () => {
    if (!title.trim()) return;
    saveTask({
      id: crypto.randomUUID(),
      date,
      time,
      title: title.trim(),
      category,
      done: false,
    });
    setTitle("");
  };

  return (
    <div className="p-8 md:p-16 lg:p-24 max-w-5xl mx-auto flex flex-col gap-12">
      <header className="flex flex-col gap-4">
        <p className="text-ink-400 text-sm tracking-wide uppercase">Planning</p>
        <h1 className="text-4xl md:text-5xl text-ink-900 text-balance">
          Composez votre journée, sans pression.
        </h1>
      </header>

      {/* Date selector */}
      <div className="flex items-center justify-between bg-clay-50 rounded-full p-2 pl-6">
        <button
          onClick={() => setDate(format(subDays(parseISO(date), 1), "yyyy-MM-dd"))}
          className="text-ink-600 hover:text-ink-900 transition-colors"
          aria-label="Jour précédent"
        >
          ←
        </button>
        <p className="font-serif text-lg tracking-tight">
          {format(parseISO(date), "EEEE d MMMM", { locale: fr })}
        </p>
        <button
          onClick={() => setDate(format(addDays(parseISO(date), 1), "yyyy-MM-dd"))}
          className="text-ink-600 hover:text-ink-900 transition-colors size-10 rounded-full hover:bg-clay-200"
          aria-label="Jour suivant"
        >
          →
        </button>
      </div>

      {/* Add form */}
      <div className="bg-clay-50 rounded-[2rem] p-6 md:p-8 flex flex-col gap-4">
        <h3 className="font-serif text-xl tracking-tight">Ajouter un moment</h3>
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="bg-clay-100 border-none rounded-2xl px-4 py-3 text-ink-900 focus:ring-1 focus:ring-sage-base focus:outline-none"
          />
          <input
            type="text"
            placeholder="Ex: marche tranquille, thé chaud, méditation..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            className="flex-1 bg-clay-100 border-none rounded-2xl px-4 py-3 text-ink-900 placeholder:text-ink-400 focus:ring-1 focus:ring-sage-base focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={
                "px-4 py-2 rounded-full text-sm border transition-all " +
                (category === c.key
                  ? c.bg + " border-ink-400 text-ink-900"
                  : "bg-transparent border-clay-200 text-ink-600 hover:border-clay-300")
              }
            >
              {c.label}
            </button>
          ))}
          <button
            onClick={add}
            className="ml-auto bg-ink-900 text-clay-50 px-6 py-2 rounded-full text-sm hover:bg-ink-600 transition-colors"
          >
            Planter →
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex flex-col gap-3">
        {dayTasks.length === 0 ? (
          <p className="text-ink-400 italic text-center py-12">
            Cette journée est encore une page blanche.
          </p>
        ) : (
          dayTasks.map((t) => {
            const cat = categories.find((c) => c.key === t.category)!;
            return (
              <div
                key={t.id}
                className="flex items-center gap-4 bg-clay-50 rounded-2xl p-5 group"
              >
                <button
                  onClick={() => toggleTask(t.id)}
                  className={
                    "size-6 rounded-full border-2 transition-all shrink-0 " +
                    (t.done
                      ? "bg-sage-base border-sage-base"
                      : "border-clay-300 hover:border-sage-base")
                  }
                  aria-label="Marquer comme fait"
                />
                <span className="font-mono text-sm text-ink-600 tabular-nums w-14">
                  {t.time}
                </span>
                <span
                  className={
                    "flex-1 " + (t.done ? "line-through text-ink-400" : "text-ink-900")
                  }
                >
                  {t.title}
                </span>
                <span
                  className={
                    "text-xs px-3 py-1 rounded-full " + cat.bg + " text-ink-900"
                  }
                >
                  {cat.label}
                </span>
                <button
                  onClick={() => deleteTask(t.id)}
                  className="text-ink-400 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Supprimer"
                >
                  ×
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
