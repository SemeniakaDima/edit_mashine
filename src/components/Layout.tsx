import { useMemo, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const nav = [
  { to: "/", label: "Дашборд", end: true },
  { to: "/machines", label: "Автоматы" },
  { to: "/transactions", label: "Транзакции" },
  { to: "/cards", label: "Карты клиентов" },
  { to: "/payments", label: "Способы оплаты" },
] as const;

export interface LayoutOutletContext {
  search: string;
}

export function Layout() {
  const [search, setSearch] = useState("");

  const ctx = useMemo(() => ({ search }), [search]);

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-4 py-5">
          <div className="text-xs font-semibold uppercase tracking-wide text-sky-600">Вода CRM</div>
          <div className="mt-1 text-sm font-medium text-slate-800">Привозная вода</div>
        </div>
        <nav className="flex flex-col gap-0.5 p-2">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sky-50 text-sky-800"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                ].join(" ")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
          <div className="min-w-[200px] flex-1">
            <label className="sr-only" htmlFor="global-search">
              Поиск
            </label>
            <input
              id="global-search"
              type="search"
              placeholder="ID транзакции, автомата или адрес…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full max-w-xl rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none ring-sky-500 focus:border-sky-400 focus:bg-white focus:ring-2"
            />
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">
          <Outlet context={ctx} />
        </main>
      </div>
    </div>
  );
}
