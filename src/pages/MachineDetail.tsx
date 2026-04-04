import { Link, useParams } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import { machines, transactions } from "../data/demo";
import { formatDateTime, formatRub } from "../lib/format";
import { PAYMENT_LABELS, PRODUCT } from "../lib/types";
import { countByPaymentMethod, filterTransactionsByPeriod } from "../lib/stats";
import { PaymentBar } from "../components/PaymentBar";

export function MachineDetail() {
  const { id } = useParams();
  const m = machines.find((x) => x.id === id);

  if (!m) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
        <p className="font-medium">Автомат не найден.</p>
        <Link to="/machines" className="mt-2 inline-block text-sm text-sky-800 underline">
          К списку автоматов
        </Link>
      </div>
    );
  }

  const txs = transactions.filter((t) => t.machineId === m.id).sort((a, b) => b.at.localeCompare(a.at));
  const weekTx = filterTransactionsByPeriod(txs, "week");
  const byPay = countByPaymentMethod(weekTx);
  const payTotal = weekTx.reduce((s, t) => s + t.amount, 0);
  const pct = Math.round((m.tankLiters / m.tankCapacityLiters) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link to="/machines" className="text-sm font-medium text-sky-700 hover:text-sky-900">
            ← Все автоматы
          </Link>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">{m.name}</h1>
          <p className="mt-1 text-sm text-slate-600">{m.address}</p>
          <p className="mt-2 text-xs text-slate-500">
            Продукт: {PRODUCT.name} ({PRODUCT.unit})
          </p>
        </div>
        <StatusBadge status={m.status} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium uppercase text-slate-500">Бак</div>
          <div className="mt-2 text-xl font-semibold text-slate-900">
            {m.tankLiters} / {m.tankCapacityLiters} л
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full bg-sky-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium uppercase text-slate-500">Цена за литр</div>
          <div className="mt-2 text-xl font-semibold text-slate-900">{formatRub(m.pricePerLiter)}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium uppercase text-slate-500">Последний heartbeat</div>
          <div className="mt-2 text-lg font-semibold text-slate-900">{formatDateTime(m.lastHeartbeat)}</div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Оплаты за 7 дней</h2>
          <div className="mt-4">
            <PaymentBar byMethod={byPay} total={payTotal} />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Сводка</h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>
              Операций за 7 дней: <strong>{weekTx.length}</strong>
            </li>
            <li>
              Выручка за 7 дней: <strong>{formatRub(payTotal)}</strong>
            </li>
            <li>
              Всего операций в демо: <strong>{txs.length}</strong>
            </li>
          </ul>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">История транзакций</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-2 font-medium">Время</th>
                <th className="pb-2 font-medium">Литры</th>
                <th className="pb-2 font-medium">Сумма</th>
                <th className="pb-2 font-medium">Оплата</th>
              </tr>
            </thead>
            <tbody>
              {txs.slice(0, 20).map((t) => (
                <tr key={t.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2">{formatDateTime(t.at)}</td>
                  <td className="py-2">{t.liters}</td>
                  <td className="py-2 font-medium">{formatRub(t.amount)}</td>
                  <td className="py-2 text-slate-700">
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
