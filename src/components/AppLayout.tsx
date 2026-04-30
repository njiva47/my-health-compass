import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useHealthData } from "@/hooks/use-health-data";
import { getProfile } from "@/lib/health-store";

const nav = [
  { to: "/", label: "Aujourd'hui" },
  { to: "/planning", label: "Planning" },
  { to: "/saisie", label: "Saisie du jour" },
  { to: "/profil", label: "Profil" },
] as const;

export function AppLayout() {
  const profile = useHealthData(getProfile);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-dvh bg-clay-100 text-ink-900 flex flex-col md:flex-row">
      <nav className="w-full md:w-72 shrink-0 p-8 md:p-12 flex flex-col gap-12 border-b md:border-b-0 md:border-r border-clay-200">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="size-12 rounded-full bg-sage-light flex items-center justify-center">
            <span className="font-serif text-lg text-ink-900">
              {profile.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="font-serif text-lg tracking-tight">{profile.name}</p>
            <p className="text-sm text-ink-600">À l'écoute</p>
          </div>
        </Link>

        <div className="flex md:flex-col gap-6 text-sm text-ink-600 overflow-x-auto md:overflow-visible">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  "flex items-center gap-3 transition-colors whitespace-nowrap " +
                  (active ? "text-ink-900" : "hover:text-ink-900")
                }
              >
                <span
                  className={
                    "size-1.5 rounded-full transition-colors " +
                    (active ? "bg-sage-base" : "bg-clay-300")
                  }
                />
                {item.label}
              </Link>
            );
          })}
        </div>

        <p className="hidden md:block mt-auto text-xs text-ink-400 leading-relaxed">
          Une application qui respecte votre rythme. Vos données restent sur cet appareil.
        </p>
      </nav>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
