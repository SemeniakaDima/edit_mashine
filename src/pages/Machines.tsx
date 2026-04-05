import { useMemo } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { machines, products, transactions } from "../data/demo";
import { formatDateTime, formatRub } from "../lib/format";
import { lastTransactionAtForMachine } from "../lib/stats";

export function Machines() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    if (!q) return machines;
    return machines.filter(
      (m) =>
        m.id.toLowerCase().includes(q) ||
        m.name.toLowerCase().includes(q) ||
        m.address.toLowerCase().includes(q),
    );
  }, [q]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Автоматы"
        subtitle="Статус линии, остаток в баке и цена за литр — в одной таблице."
      />

      <div className="surface-table-wrap">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="table-head text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Название</th>
              <th className="px-5 py-3.5">Продукт</th>
              <th className="px-5 py-3.5">Адрес</th>
              <th className="px-5 py-3.5">Статус</th>
              <th className="px-5 py-3.5">Бак</th>
              <th className="px-5 py-3.5">Цена / л</th>
              <th className="px-5 py-3.5">Последняя продажа</th>
              <th className="px-5 py-3.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((m) => {
              const last = lastTransactionAtForMachine(m.id, transactions);
              const pct = Math.round((m.tankLiters / m.tankCapacityLiters) * 100);
              const prod = products.find((p) => p.id === m.productId);
              return (
                <tr key={m.id} className="transition-colors hover:bg-slate-50/80">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">{m.name}</div>
                    <div className="mt-0.5 font-mono text-xs text-slate-400">{m.id}</div>
                  </td>
                  <td className="max-w-[140px] px-5 py-4 text-sm text-slate-700">
                    {prod?.name ?? m.productId}
                  </td>
                  <td className="max-w-xs px-5 py-4 text-slate-600">{m.address}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={m.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-medium tabular-nums text-slate-800">
                      {m.tankLiters} / {m.tankCapacityLiters} л
                    </div>
                    <div className="mt-2 h-2 w-36 overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-900/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </td>
                  <td className="px-5 py-4 font-medium tabular-nums text-slate-900">{formatRub(m.pricePerLiter)}</td>
                  <td className="px-5 py-4 text-slate-600">{last ? formatDateTime(last) : "—"}</td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/machines/${m.id}`}
                      className="inline-flex items-center text-sm font-semibold text-teal-700 transition-colors hover:text-teal-900"
                    >
                      Подробнее
                      <span className="ml-1" aria-hidden>
                        →
                      </span>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
