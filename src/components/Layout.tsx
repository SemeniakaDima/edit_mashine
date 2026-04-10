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
        fillOpacity="0.25"
      />
      <defs>
        <linearGradient id="dropletGrad" x1="8" y1="4" x2="26" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6ee7b7" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Layout() {
  const [search, setSearch] = useState("");

  const ctx = useMemo(() => ({ search }), [search]);

  return (
    <div className="flex min-h-screen bg-[#F9FAFB]">
      <aside className="flex w-64 shrink-0 flex-col border-r border-zinc-200/60 bg-white shadow-[4px_0_24px_-12px_rgba(0,0,0,0.06)]">
        <div className="border-b border-zinc-100 px-5 py-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 ring-1 ring-emerald-100">
              <DropletIcon className="h-7 w-7" />
            </div>
            <div>
              <div className="font-display text-lg tracking-tight text-zinc-900">AquaLedger</div>
              <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                Операционная панель
              </div>
            </div>
          </div>
        </div>
        <nav className="flex max-h-[calc(100dvh-12rem)] flex-col gap-0.5 overflow-y-auto p-3 pr-2">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={"end" in item ? item.end : false}
              className={({ isActive }) =>
                [
                  "relative rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "bg-emerald-50 text-emerald-900"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <span
                      className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-full bg-emerald-500"
                      aria-hidden
                    />
                  ) : null}
                  <span className={isActive ? "pl-2.5" : ""}>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto border-t border-zinc-100 p-4">
          <p className="text-[11px] leading-relaxed text-zinc-500">Панель оператора · демо-данные</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 border-b border-zinc-200/60 bg-white/80 px-6 py-4 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative min-w-[200px] flex-1">
              <label className="sr-only" htmlFor="global-search">
                Поиск
              </label>
              <span
                className="pointer-events-none absolute left-3.5 top-1/2 text-zinc-400 -translate-y-1/2"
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
                className="w-full max-w-xl cursor-text rounded-2xl border border-zinc-200/90 bg-white py-2.5 pl-10 pr-4 text-sm text-zinc-900 shadow-sm outline-none transition-[box-shadow,border-color] duration-200 placeholder:text-zinc-400 focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/15"
              />
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1400px] flex-1 overflow-auto px-6 py-8 lg:px-10">
          <Outlet context={ctx} />
        </main>
      </div>
    </div>
  );
}
