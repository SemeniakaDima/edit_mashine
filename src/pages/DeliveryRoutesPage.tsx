import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { deliveryRoutes, employees, machines } from "../data/demo";

export function DeliveryRoutesPage() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    if (!q) return deliveryRoutes;
    return deliveryRoutes.filter(
      (r) =>
        r.id.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.schedule.toLowerCase().includes(q),
    );
  }, [q]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Маршруты"
        subtitle="Маршруты обслуживания и пополнения: привязка к автоматам и ответственному сотруднику."
      />

      <div className="space-y-4">
        {rows.map((route) => {
          const resp = employees.find((e) => e.id === route.responsibleEmployeeId);
          const routeMachines = route.machineIds
            .map((id) => machines.find((m) => m.id === id))
            .filter(Boolean);
          return (
            <article key={route.id} className="surface-card p-6 lg:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-emerald-700">{route.code}</span>
                    <span className="text-zinc-300">·</span>
                    <span className="font-mono text-xs text-zinc-400">{route.id}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-zinc-900">{route.name}</h2>
                  <p className="mt-2 text-sm text-zinc-600">
                    <span className="font-medium text-zinc-700">График:</span> {route.schedule}
                  </p>
                  <p className="mt-1 text-sm text-zinc-600">
                    <span className="font-medium text-zinc-700">Ответственный:</span>{" "}
                    {resp?.name ?? route.responsibleEmployeeId}
                    {resp?.role ? ` · ${resp.role}` : ""}
                  </p>
                </div>
              </div>
              <div className="mt-5 border-t border-zinc-100 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Автоматы на маршруте ({route.machineIds.length})
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {routeMachines.map((m) =>
                    m ? (
                      <li
                        key={m.id}
                        className="rounded-lg bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 ring-1 ring-zinc-200/80"
                      >
                        {m.name}
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
