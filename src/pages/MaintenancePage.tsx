import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { employees, machines, maintenanceRecords } from "../data/demo";
import { formatDateTime } from "../lib/format";
import {
  MAINTENANCE_STATUS_LABELS,
  MAINTENANCE_TYPE_LABELS,
  type MaintenanceStatus,
  type MaintenanceType,
} from "../lib/types";

const statusStyle: Record<MaintenanceStatus, string> = {
  open: "bg-amber-500/10 text-amber-900 ring-amber-500/25",
  in_progress: "bg-emerald-500/10 text-emerald-900 ring-emerald-500/25",
  done: "bg-emerald-500/10 text-emerald-800 ring-emerald-500/25",
};

const typeStyle: Record<MaintenanceType, string> = {
  preventive: "text-violet-700",
  repair: "text-rose-700",
  refill_audit: "text-emerald-800",
};

export function MaintenancePage() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    const sorted = [...maintenanceRecords].sort(
      (a, b) => new Date(b.openedAt).getTime() - new Date(a.openedAt).getTime(),
    );
    if (!q) return sorted;
    return sorted.filter((r) => {
      const m = machines.find((x) => x.id === r.machineId);
      return (
        r.id.toLowerCase().includes(q) ||
        r.machineId.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        (m?.name.toLowerCase().includes(q) ?? false)
      );
    });
  }, [q]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Обслуживание"
        subtitle="Заявки и работы по автоматам: профилактика, ремонт, ревизия."
      />

      <div className="surface-table-wrap">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="table-head text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="px-5 py-3.5">ID</th>
              <th className="px-5 py-3.5">Автомат</th>
              <th className="px-5 py-3.5">Тип</th>
              <th className="px-5 py-3.5">Статус</th>
              <th className="px-5 py-3.5">Открыто</th>
              <th className="px-5 py-3.5">Закрыто</th>
              <th className="px-5 py-3.5">Исполнитель</th>
              <th className="px-5 py-3.5">Описание</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white">
            {rows.map((r) => {
              const m = machines.find((x) => x.id === r.machineId);
              const emp = r.assigneeEmployeeId
                ? employees.find((e) => e.id === r.assigneeEmployeeId)
                : undefined;
              return (
                <tr key={r.id} className="transition-colors hover:bg-zinc-50/90">
                  <td className="px-5 py-4 font-mono text-xs text-zinc-500">{r.id}</td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-zinc-900">{m?.name ?? r.machineId}</div>
                    <div className="text-xs text-zinc-400">{r.machineId}</div>
                  </td>
                  <td className={`px-5 py-4 text-xs font-semibold ${typeStyle[r.type]}`}>
                    {MAINTENANCE_TYPE_LABELS[r.type]}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusStyle[r.status]}`}
                    >
                      {MAINTENANCE_STATUS_LABELS[r.status]}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-zinc-600">{formatDateTime(r.openedAt)}</td>
                  <td className="px-5 py-4 text-zinc-600">{r.closedAt ? formatDateTime(r.closedAt) : "—"}</td>
                  <td className="px-5 py-4 text-zinc-700">{emp?.name ?? r.assigneeEmployeeId ?? "—"}</td>
                  <td className="max-w-xs px-5 py-4 text-zinc-600">{r.summary}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
