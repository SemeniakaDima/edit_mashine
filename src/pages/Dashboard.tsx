import { PaymentBar } from "../components/PaymentBar";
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
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Дашборд</h1>
        <p className="mt-1 text-sm text-slate-600">
          Один продукт: привозная вода в тару. Сводка за сегодня и за 7 дней.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi title="Выручка сегодня" value={formatRub(sumRevenue(todayTx))} hint={`${todayTx.length} операций`} />
        <Kpi title="Выручка за 7 дней" value={formatRub(sumRevenue(weekTx))} hint={`${weekTx.length} операций`} />
        <Kpi title="Литры за 7 дней" value={formatLiters(sumLiters(weekTx))} hint="по всем автоматам" />
        <Kpi
          title="Автоматы онлайн"
          value={`${onlineMachinesCount(machines)} / ${machines.length}`}
          hint="по последнему heartbeat"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Оплаты за 7 дней</h2>
          <p className="mt-1 text-sm text-slate-500">Доля выручки по каналам</p>
          <div className="mt-5">
            <PaymentBar byMethod={byPay} total={payTotal} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Выручка по автоматам</h2>
          <p className="mt-1 text-sm text-slate-500">За последние 7 дней</p>
          <ul className="mt-4 space-y-3">
            {byMachine.map((row) => (
              <li key={row.machineId} className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-800">{row.name}</span>
                <span className="text-slate-600">{formatRub(row.amount)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Последние транзакции</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-2 font-medium">Время</th>
                <th className="pb-2 font-medium">Автомат</th>
                <th className="pb-2 font-medium">Литры</th>
                <th className="pb-2 font-medium">Сумма</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 8).map((t) => {
                const m = machines.find((x) => x.id === t.machineId);
                return (
                  <tr key={t.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 text-slate-700">{formatDateTime(t.at)}</td>
                    <td className="py-2 text-slate-800">{m?.name ?? t.machineId}</td>
                    <td className="py-2">{t.liters}</td>
                    <td className="py-2 font-medium">{formatRub(t.amount)}</td>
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

function Kpi({ title, value, hint }: { title: string; value: string; hint: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold text-slate-900">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{hint}</div>
    </div>
  );
}
