import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { customers } from "../data/demo";
import { CUSTOMER_TYPE_LABELS } from "../lib/types";

export function CustomersPage() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    if (!q) return customers;
    return customers.filter(
      (c) =>
        c.id.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        (c.phone?.toLowerCase().includes(q) ?? false) ||
        (c.email?.toLowerCase().includes(q) ?? false),
    );
  }, [q]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Клиенты"
        subtitle="Физлица и организации, привязанные к картам лояльности и истории покупок."
      />

      <div className="surface-table-wrap">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="table-head text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="px-5 py-3.5">ID</th>
              <th className="px-5 py-3.5">Имя</th>
              <th className="px-5 py-3.5">Тип</th>
              <th className="px-5 py-3.5">Телефон</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Адрес</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white">
            {rows.map((c) => (
              <tr key={c.id} className="transition-colors hover:bg-zinc-50/90">
                <td className="px-5 py-4 font-mono text-xs text-zinc-500">{c.id}</td>
                <td className="px-5 py-4 font-semibold text-zinc-900">{c.name}</td>
                <td className="px-5 py-4 text-zinc-600">{CUSTOMER_TYPE_LABELS[c.type]}</td>
                <td className="px-5 py-4 tabular-nums text-zinc-700">{c.phone ?? "—"}</td>
                <td className="px-5 py-4 text-zinc-600">{c.email ?? "—"}</td>
                <td className="max-w-xs px-5 py-4 text-zinc-600">{c.address ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
