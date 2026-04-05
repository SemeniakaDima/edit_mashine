import { Link, useParams } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import { PageHeader } from "../components/PageHeader";
import { PaymentBar } from "../components/PaymentBar";
import { machines, products, transactions } from "../data/demo";
import { formatDateTime, formatRub } from "../lib/format";
import { PAYMENT_LABELS } from "../lib/types";
import { countByPaymentMethod, filterTransactionsByPeriod } from "../lib/stats";

export function MachineDetail() {
  const { id } = useParams();
  const m = machines.find((x) => x.id === id);

  if (!m) {
    return (
      <div className="surface-card border-amber-200/80 bg-amber-50/90 p-8 text-amber-950">
        <p className="font-display text-lg font-semibold">Автомат не найден</p>
        <Link
          to="/machines"
          className="mt-4 inline-flex text-sm font-semibold text-teal-800 underline-offset-4 hover:underline"
        >
          ← К списку автоматов
        </Link>
      </div>
    );
  }

  const txs = transactions.filter((t) => t.machineId === m.id).sort((a, b) => b.at.localeCompare(a.at));
  const weekTx = filterTransactionsByPeriod(txs, "week");
  const byPay = countByPaymentMethod(weekTx);
  const payTotal = weekTx.reduce((s, t) => s + t.amount, 0);
  const pct = Math.round((m.tankLiters / m.tankCapacityLiters) * 100);
  const product = products.find((p) => p.id === m.productId);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            to="/machines"
            className="text-sm font-semibold text-teal-700 transition-colors hover:text-teal-900"
          >
            ← Все автоматы
          </Link>
          <PageHeader title={m.name} subtitle={m.address} />
          <p className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            Продукт: {product ? `${product.name} (${product.unit})` : m.productId}
          </p>
        </div>
        <StatusBadge status={m.status} />
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="surface-card p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">Бак</div>
          <div className="mt-2 font-display text-2xl font-semibold text-slate-900">
            {m.tankLiters} / {m.tankCapacityLiters} л
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-900/5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-400"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <div className="surface-card p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">Цена за литр</div>
          <div className="mt-2 font-display text-2xl font-semibold text-slate-900">{formatRub(m.pricePerLiter)}</div>
        </div>
        <div className="surface-card p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Последний heartbeat
          </div>
          <div className="mt-2 text-lg font-semibold text-slate-900">{formatDateTime(m.lastHeartbeat)}</div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface-card p-6 lg:p-7">
          <h2 className="font-display text-xl font-semibold text-slate-900">Оплаты за 7 дней</h2>
          <div className="mt-6">
            <PaymentBar byMethod={byPay} total={payTotal} />
          </div>
        </div>
        <div className="surface-card p-6 lg:p-7">
          <h2 className="font-display text-xl font-semibold text-slate-900">Сводка</h2>
          <ul className="mt-6 space-y-3 text-sm text-slate-700">
            <li className="flex justify-between border-b border-slate-100 pb-3">
              <span className="text-slate-500">Операций за 7 дней</span>
              <strong className="tabular-nums text-slate-900">{weekTx.length}</strong>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-3">
              <span className="text-slate-500">Выручка за 7 дней</span>
              <strong className="tabular-nums text-slate-900">{formatRub(payTotal)}</strong>
            </li>
            <li className="flex justify-between pt-1">
              <span className="text-slate-500">Всего в демо</span>
              <strong className="tabular-nums text-slate-900">{txs.length}</strong>
            </li>
          </ul>
        </div>
      </div>

      <div className="surface-card p-6 lg:p-7">
        <h2 className="font-display text-xl font-semibold text-slate-900">История транзакций</h2>
        <div className="surface-table-wrap mt-6">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="table-head text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Время</th>
                <th className="px-5 py-3.5">Литры</th>
                <th className="px-5 py-3.5 text-right">Сумма</th>
                <th className="px-5 py-3.5">Оплата</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {txs.slice(0, 20).map((t) => (
                <tr key={t.id} className="transition-colors hover:bg-slate-50/80">
                  <td className="px-5 py-3.5 text-slate-600">{formatDateTime(t.at)}</td>
                  <td className="px-5 py-3.5 tabular-nums text-slate-800">{t.liters}</td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-slate-900">
                    {formatRub(t.amount)}
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">
                    {PAYMENT_LABELS[t.paymentMethod]}
                    {t.clientCardMask ? ` · ${t.clientCardMask}` : ""}
                    {t.qrProvider ? ` · ${t.qrProvider}` : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
