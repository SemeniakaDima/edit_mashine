import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { employees } from "../data/demo";

export function EmployeesPage() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    if (!q) return employees;
    return employees.filter(
      (e) =>
        e.id.toLowerCase().includes(q) ||
        e.name.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        (e.email?.toLowerCase().includes(q) ?? false),
    );
  }, [q]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Сотрудники"
        subtitle="Водители, инженеры, инкассация и офис — демо-справочник персонала."
      />

      <div className="surface-table-wrap">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="table-head text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="px-5 py-3.5">ID</th>
              <th className="px-5 py-3.5">ФИО</th>
              <th className="px-5 py-3.5">Роль</th>
              <th className="px-5 py-3.5">Телефон</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white">
            {rows.map((e) => (
              <tr key={e.id} className="transition-colors hover:bg-zinc-50/90">
                <td className="px-5 py-4 font-mono text-xs text-zinc-500">{e.id}</td>
                <td className="px-5 py-4 font-semibold text-zinc-900">{e.name}</td>
                <td className="px-5 py-4 text-zinc-700">{e.role}</td>
                <td className="px-5 py-4 tabular-nums text-zinc-600">{e.phone}</td>
                <td className="px-5 py-4 text-zinc-600">{e.email ?? "—"}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                      e.active
                        ? "bg-emerald-500/10 text-emerald-800 ring-emerald-500/25"
                        : "bg-zinc-100 text-zinc-500 ring-zinc-300/50"
                    }`}
                  >
                    {e.active ? "Активен" : "Неактивен"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
