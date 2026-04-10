import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { financePeriods } from "../data/demo";
import { formatRub } from "../lib/format";

export function FinancePage() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    const sorted = [...financePeriods].sort((a, b) => b.periodStart.localeCompare(a.periodStart));
    if (!q) return sorted;
    return sorted.filter(
      (f) =>
        f.id.toLowerCase().includes(q) ||
        f.note?.toLowerCase().includes(q) ||
        f.periodStart.includes(q),
    );
  }, [q]);

  const latest = rows[0];
  const totals = useMemo(() => {
    return rows.reduce(
      (acc, f) => {
        acc.revenue += f.revenueRub;
        acc.expenses += f.expensesRub;
        acc.net += f.netRub;
        return acc;
      },
      { revenue: 0, expenses: 0, net: 0 },
    );
  }, [rows]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Финансы"
        subtitle="Сводные периоды: выручка, расходы и чистый результат (демо-отчётность)."
      />

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card relative overflow-hidden p-5">
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-700 to-emerald-500"
            aria-hidden
          />
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Последний период · выручка
          </div>
          <div className="mt-2 font-display text-2xl font-semibold text-zinc-900">
            {latest ? formatRub(latest.revenueRub) : "—"}
          </div>
          <div className="mt-1 text-xs text-zinc-500">{latest ? `${latest.periodStart} — ${latest.periodEnd}` : ""}</div>
        </div>
        <div className="surface-card relative overflow-hidden p-5">
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zinc-500 to-zinc-400"
            aria-hidden
          />
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Расходы (период)
          </div>
          <div className="mt-2 font-display text-2xl font-semibold text-zinc-900">
            {latest ? formatRub(latest.expensesRub) : "—"}
          </div>
        </div>
        <div className="surface-card relative overflow-hidden p-5">
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-600 to-emerald-400"
            aria-hidden
          />
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Чистый результат
          </div>
          <div className="mt-2 font-display text-2xl font-semibold text-zinc-900">
            {latest ? formatRub(latest.netRub) : "—"}
          </div>
        </div>
        <div className="surface-card relative overflow-hidden p-5">
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-800 to-emerald-600"
            aria-hidden
          />
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Σ по таблице (все строки)
          </div>
          <div className="mt-2 font-display text-xl font-semibold text-zinc-900">{formatRub(totals.net)}</div>
          <div className="mt-1 text-xs text-zinc-500">чистый итог</div>
        </div>
      </section>

      <div className="surface-table-wrap">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="table-head text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="px-5 py-3.5">Период</th>
              <th className="px-5 py-3.5 text-right">Выручка</th>
              <th className="px-5 py-3.5 text-right">Расходы</th>
              <th className="px-5 py-3.5 text-right">Чистыми</th>
              <th className="px-5 py-3.5">Комментарий</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white">
            {rows.map((f) => (
              <tr key={f.id} className="transition-colors hover:bg-zinc-50/90">
                <td className="px-5 py-4">
                  <div className="font-mono text-xs text-zinc-500">{f.id}</div>
                  <div className="font-medium text-zinc-900">
                    {f.periodStart} — {f.periodEnd}
                  </div>
                </td>
                <td className="px-5 py-4 text-right font-semibold tabular-nums text-zinc-900">
                  {formatRub(f.revenueRub)}
                </td>
                <td className="px-5 py-4 text-right tabular-nums text-zinc-700">{formatRub(f.expensesRub)}</td>
                <td className="px-5 py-4 text-right font-semibold tabular-nums text-emerald-800">{formatRub(f.netRub)}</td>
                <td className="max-w-sm px-5 py-4 text-zinc-600">{f.note ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
