import { PaymentBar } from "../components/PaymentBar";
import { PageHeader } from "../components/PageHeader";
import { machines, transactions } from "../data/demo";
import { formatDateTime, formatLiters, formatRub } from "../lib/format";
import {
  countByPaymentMethod,
  filterTransactionsByPeriod,
  onlineMachinesCount,
  revenueByMachine,
  sumLiters,
  sumRevenue,
} from "../lib/stats";

export function Dashboard() {
  const weekTx = filterTransactionsByPeriod(transactions, "week");
  const todayTx = filterTransactionsByPeriod(transactions, "today");
  const byPay = countByPaymentMethod(weekTx);
  const payTotal = sumRevenue(weekTx);
  const byMachine = revenueByMachine(weekTx, machines).sort((a, b) => b.amount - a.amount);

  return (
    <div className="space-y-10">
      <PageHeader
        title="Дашборд"
        subtitle="Один продукт — привозная вода в тару. Сводка за сегодня и за семь дней в едином операторском стиле."
      />

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi title="Выручка сегодня" value={formatRub(sumRevenue(todayTx))} hint={`${todayTx.length} операций`} accent="teal" />
        <Kpi title="Выручка за 7 дней" value={formatRub(sumRevenue(weekTx))} hint={`${weekTx.length} операций`} accent="cyan" />
        <Kpi title="Литры за 7 дней" value={formatLiters(sumLiters(weekTx))} hint="по всем автоматам" accent="indigo" />
        <Kpi
          title="Автоматы онлайн"
          value={`${onlineMachinesCount(machines)} / ${machines.length}`}
          hint="по последнему heartbeat"
          accent="emerald"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface-card p-6 lg:p-7">
          <h2 className="font-display text-xl font-semibold text-slate-900">Оплаты за 7 дней</h2>
          <p className="mt-1 text-sm text-slate-500">Доля выручки по каналам</p>
          <div className="mt-6">
            <PaymentBar byMethod={byPay} total={payTotal} />
          </div>
        </div>

        <div className="surface-card p-6 lg:p-7">
          <h2 className="font-display text-xl font-semibold text-slate-900">Выручка по автоматам</h2>
          <p className="mt-1 text-sm text-slate-500">За последние 7 дней</p>
          <ul className="mt-6 space-y-0 divide-y divide-slate-100">
            {byMachine.map((row) => (
              <li key={row.machineId} className="flex items-center justify-between py-3 text-sm first:pt-0">
                <span className="font-medium text-slate-800">{row.name}</span>
                <span className="tabular-nums font-semibold text-slate-900">{formatRub(row.amount)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="surface-card p-6 lg:p-7">
        <h2 className="font-display text-xl font-semibold text-slate-900">Последние транзакции</h2>
        <p className="mt-1 text-sm text-slate-500">Свежие операции по всем точкам</p>
        <div className="surface-table-wrap mt-6">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="table-head text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Время</th>
                <th className="px-5 py-3.5">Автомат</th>
                <th className="px-5 py-3.5">Литры</th>
                <th className="px-5 py-3.5 text-right">Сумма</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {transactions.slice(0, 8).map((t) => {
                const m = machines.find((x) => x.id === t.machineId);
                return (
                  <tr key={t.id} className="transition-colors hover:bg-slate-50/80">
                    <td className="px-5 py-3.5 text-slate-600">{formatDateTime(t.at)}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-900">{m?.name ?? t.machineId}</td>
                    <td className="px-5 py-3.5 tabular-nums text-slate-700">{t.liters}</td>
                    <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-slate-900">
                      {formatRub(t.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const accentBar: Record<"teal" | "cyan" | "indigo" | "emerald", string> = {
  teal: "from-teal-500 to-emerald-400",
  cyan: "from-cyan-500 to-sky-400",
  indigo: "from-indigo-500 to-violet-400",
  emerald: "from-emerald-500 to-teal-400",
};

function Kpi({
  title,
  value,
  hint,
  accent,
}: {
  title: string;
  value: string;
  hint: string;
  accent: keyof typeof accentBar;
}) {
  return (
    <div className="surface-card relative overflow-hidden p-5 lg:p-6">
      <div
        className={`absolute left-0 right-0 top-0 h-1 bg-gradient-to-r opacity-95 ${accentBar[accent]}`}
        aria-hidden
      />
      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{title}</div>
      <div className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.65rem]">
        {value}
      </div>
      <div className="mt-2 text-xs text-slate-500">{hint}</div>
    </div>
  );
}
