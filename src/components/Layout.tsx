import { useMemo, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const nav = [
  { to: "/", label: "Дашборд", end: true },
  { to: "/machines", label: "Автоматы" },
  { to: "/products", label: "Продукты" },
  { to: "/transactions", label: "Транзакции" },
  { to: "/customers", label: "Клиенты" },
  { to: "/loyalty-cards", label: "Карты лояльности" },
  { to: "/employees", label: "Сотрудники" },
  { to: "/routes", label: "Маршруты" },
  { to: "/maintenance", label: "Обслуживание" },
  { to: "/finance", label: "Финансы" },
  { to: "/payments", label: "Способы оплаты" },
] as const;

export interface LayoutOutletContext {
  search: string;
}

function DropletIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        d="M16 4s8 8.2 8 14.5a8 8 0 1 1-16 0C8 12.2 16 4 16 4Z"
        className="fill-[url(#dropletGrad)]"
      />
      <path
        d="M16 10c2.8 3.1 5 6.4 5 8.5a5 5 0 1 1-10 0c0-2.1 2.2-5.4 5-8.5Z"
        fill="white"
        fillOpacity="0.22"
      />
      <defs>
        <linearGradient id="dropletGrad" x1="8" y1="4" x2="26" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5eead4" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Layout() {
  const [search, setSearch] = useState("");

  const ctx = useMemo(() => ({ search }), [search]);

  return (
    <div className="flex min-h-screen">
      <aside className="relative flex w-64 shrink-0 flex-col border-r border-white/5 bg-[#0a0e17] text-slate-300 shadow-[8px_0_32px_-8px_rgba(0,0,0,0.35)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(45,212,191,0.15), transparent), radial-gradient(circle at 100% 100%, rgba(56,189,248,0.08), transparent 55%)",
          }}
        />
        <div className="relative border-b border-white/5 px-5 py-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
              <DropletIcon className="h-7 w-7" />
            </div>
            <div>
              <div className="font-display text-lg font-semibold tracking-tight text-white">AquaLedger</div>
              <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-teal-400/90">
                Привозная вода
              </div>
            </div>
          </div>
        </div>
        <nav className="relative flex max-h-[calc(100vh-12rem)] flex-col gap-0.5 overflow-y-auto p-3 pr-2">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={"end" in item ? item.end : false}
              className={({ isActive }) =>
                [
                  "group relative rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-white/[0.08] text-white shadow-inner shadow-black/20"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-white",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <span
                      className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-teal-300 to-cyan-500 shadow-[0_0_12px_rgba(45,212,191,0.6)]"
                      aria-hidden
                    />
                  ) : null}
                  <span className={isActive ? "pl-2" : ""}>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="relative mt-auto border-t border-white/5 p-4">
          <p className="text-[11px] leading-relaxed text-slate-500">
            Панель оператора · демо-данные
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 border-b border-slate-200/60 bg-white/75 px-6 py-4 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative min-w-[200px] flex-1">
              <label className="sr-only" htmlFor="global-search">
                Поиск
              </label>
              <span
                className="pointer-events-none absolute left-3.5 top-1/2 text-slate-400 -translate-y-1/2"
                aria-hidden
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.2-5.2M10 18a8 8 0 110-16 8 8 0 010 16z"
                  />
                </svg>
              </span>
              <input
                id="global-search"
                type="search"
                placeholder="Поиск: сущность, ID, имя, адрес…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-xl rounded-xl border border-slate-200/90 bg-white/90 py-2.5 pl-10 pr-4 text-sm text-slate-800 shadow-sm outline-none transition-shadow placeholder:text-slate-400 focus:border-teal-400/60 focus:ring-2 focus:ring-teal-500/20"
              />
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto px-6 py-8 lg:px-10">
          <Outlet context={ctx} />
        </main>
      </div>
    </div>
  );
}
