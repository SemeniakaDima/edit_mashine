import { useMemo } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import type { LayoutOutletContext } from "../components/Layout";
import { machines, transactions } from "../data/demo";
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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Автоматы</h1>
        <p className="mt-1 text-sm text-slate-600">Статус, остаток в баке, цена за литр.</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">Название</th>
              <th className="px-4 py-3 font-medium">Адрес</th>
              <th className="px-4 py-3 font-medium">Статус</th>
              <th className="px-4 py-3 font-medium">Бак</th>
              <th className="px-4 py-3 font-medium">Цена / л</th>
              <th className="px-4 py-3 font-medium">Последняя продажа</th>
              <th className="px-4 py-3 font-medium" />
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => {
              const last = lastTransactionAtForMachine(m.id, transactions);
              const pct = Math.round((m.tankLiters / m.tankCapacityLiters) * 100);
              return (
                <tr key={m.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">{m.name}</div>
                    <div className="text-xs text-slate-500">{m.id}</div>
                  </td>
                  <td className="max-w-xs px-4 py-3 text-slate-700">{m.address}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={m.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-800">
                      {m.tankLiters} / {m.tankCapacityLiters} л
                    </div>
                    <div className="mt-1 h-1.5 w-32 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full bg-sky-500" style={{ width: `${pct}%` }} />
                    </div>
                  </td>
                  <td className="px-4 py-3">{formatRub(m.pricePerLiter)}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {last ? formatDateTime(last) : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      to={`/machines/${m.id}`}
                      className="text-sm font-medium text-sky-700 hover:text-sky-900"
                    >
                      Подробнее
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
