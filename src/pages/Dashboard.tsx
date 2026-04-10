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
        subtitle="Операционный обзор в реальном времени: выручка, литры, каналы оплаты и статусы автоматов за сегодня и 7 дней."
      />

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi title="Выручка сегодня" value={formatRub(sumRevenue(todayTx))} hint={`${todayTx.length} операций`} accent="emerald" />
        <Kpi title="Выручка за 7 дней" value={formatRub(sumRevenue(weekTx))} hint={`${weekTx.length} операций`} accent="emeraldMid" />
        <Kpi title="Литры за 7 дней" value={formatLiters(sumLiters(weekTx))} hint="по всем автоматам" accent="emeraldSoft" />
        <Kpi
          title="Автоматы онлайн"
          value={`${onlineMachinesCount(machines)} / ${machines.length}`}
          hint="по последнему heartbeat"
          accent="live"
          showLive
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface-card p-6 lg:p-7">
          <h2 className="font-display text-xl font-semibold text-zinc-900">Оплаты за 7 дней</h2>
          <p className="mt-1 text-sm text-zinc-500">Доля выручки по каналам</p>
          <div className="mt-6">
            <PaymentBar byMethod={byPay} total={payTotal} />
          </div>
        </div>

        <div className="surface-card p-6 lg:p-7">
          <h2 className="font-display text-xl font-semibold text-zinc-900">Выручка по автоматам</h2>
          <p className="mt-1 text-sm text-zinc-500">За последние 7 дней</p>
          <ul className="mt-6 space-y-0 divide-y divide-zinc-100">
            {byMachine.map((row) => (
              <li key={row.machineId} className="flex items-center justify-between py-3 text-sm first:pt-0">
                <span className="font-medium text-zinc-800">{row.name}</span>
                <span className="tabular-nums font-semibold text-zinc-900">{formatRub(row.amount)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="surface-card p-6 lg:p-7">
        <h2 className="font-display text-xl font-semibold text-zinc-900">Последние транзакции</h2>
        <p className="mt-1 text-sm text-zinc-500">Свежие операции по всем точкам</p>
        <div className="surface-table-wrap mt-6">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="table-head text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="px-5 py-3.5">Время</th>
                <th className="px-5 py-3.5">Автомат</th>
                <th className="px-5 py-3.5">Литры</th>
                <th className="px-5 py-3.5 text-right">Сумма</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 bg-white">
              {transactions.slice(0, 8).map((t) => {
                const m = machines.find((x) => x.id === t.machineId);
                return (
                  <tr key={t.id} className="transition-colors hover:bg-zinc-50/90">
                    <td className="px-5 py-3.5 text-zinc-600">{formatDateTime(t.at)}</td>
                    <td className="px-5 py-3.5 font-medium text-zinc-900">{m?.name ?? t.machineId}</td>
                    <td className="px-5 py-3.5 tabular-nums text-zinc-700">{t.liters}</td>
                    <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-zinc-900">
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

const accentBar: Record<"emerald" | "emeraldMid" | "emeraldSoft" | "live", string> = {
  emerald: "from-emerald-600 to-emerald-500",
  emeraldMid: "from-emerald-700 to-emerald-500",
  emeraldSoft: "from-teal-600 to-emerald-400",
  live: "from-emerald-500 to-teal-500",
};

function Kpi({
  title,
  value,
  hint,
  accent,
  showLive,
}: {
  title: string;
  value: string;
  hint: string;
  accent: keyof typeof accentBar;
  showLive?: boolean;
}) {
  return (
    <div className="surface-card relative overflow-hidden p-5 lg:p-6">
      <div
        className={`absolute left-0 right-0 top-0 h-1 bg-gradient-to-r opacity-95 ${accentBar[accent]}`}
        aria-hidden
      />
      <div className="flex items-start justify-between gap-2">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">{title}</div>
        {showLive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800 ring-1 ring-emerald-500/25">
            <span className="live-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden />
            Live
          </span>
        ) : null}
      </div>
      <div className="mt-3 font-display text-2xl font-semibold tracking-tight text-zinc-900 sm:text-[1.65rem]">
        {value}
      </div>
      <div className="mt-2 text-xs text-zinc-500">{hint}</div>
    </div>
  );
}
