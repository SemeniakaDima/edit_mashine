import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { machines, transactions } from "../data/demo";
import { formatDateTime, formatRub } from "../lib/format";
import type { PaymentMethod } from "../lib/types";
import { PAYMENT_LABELS } from "../lib/types";
import { filterTransactionsByPeriod } from "../lib/stats";

const ALL = "" as const;

const paymentOptions: { value: typeof ALL | PaymentMethod; label: string }[] = [
  { value: ALL, label: "Все способы" },
  { value: "bills", label: PAYMENT_LABELS.bills },
  { value: "coins", label: PAYMENT_LABELS.coins },
  { value: "client_card", label: PAYMENT_LABELS.client_card },
  { value: "terminal", label: PAYMENT_LABELS.terminal },
  { value: "qr", label: PAYMENT_LABELS.qr },
];

export function Transactions() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const [machineId, setMachineId] = useState<string>(ALL);
  const [paymentMethod, setPaymentMethod] = useState<typeof ALL | PaymentMethod>(ALL);
  const [period, setPeriod] = useState<"today" | "week" | "all">("week");
  const [visible, setVisible] = useState(25);

  const q = search.trim().toLowerCase();

  const filtered = useMemo(() => {
    let list = filterTransactionsByPeriod(transactions, period);
    if (machineId) list = list.filter((t) => t.machineId === machineId);
    if (paymentMethod) list = list.filter((t) => t.paymentMethod === paymentMethod);
    if (q) {
      list = list.filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.machineId.toLowerCase().includes(q) ||
          (t.clientCardMask?.toLowerCase().includes(q) ?? false),
      );
    }
    return list.sort((a, b) => b.at.localeCompare(a.at));
  }, [machineId, paymentMethod, period, q]);

  const slice = filtered.slice(0, visible);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Транзакции</h1>
        <p className="mt-1 text-sm text-slate-600">Фильтры по автомату, способу оплаты и периоду.</p>
      </div>

      <div className="flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex min-w-[160px] flex-col gap-1">
          <label className="text-xs font-medium text-slate-500" htmlFor="f-machine">
            Автомат
          </label>
          <select
            id="f-machine"
            value={machineId}
            onChange={(e) => setMachineId(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-500"
          >
            <option value={ALL}>Все</option>
            {machines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex min-w-[180px] flex-col gap-1">
          <label className="text-xs font-medium text-slate-500" htmlFor="f-pay">
            Оплата
          </label>
          <select
            id="f-pay"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as typeof ALL | PaymentMethod)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-500"
          >
            {paymentOptions.map((o) => (
              <option key={o.value || "all"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex min-w-[160px] flex-col gap-1">
          <label className="text-xs font-medium text-slate-500" htmlFor="f-period">
            Период
          </label>
          <select
            id="f-period"
            value={period}
            onChange={(e) => setPeriod(e.target.value as typeof period)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-500"
          >
            <option value="today">Сегодня</option>
            <option value="week">7 дней</option>
            <option value="all">Всё время</option>
          </select>
        </div>
        <div className="flex flex-1 min-w-[200px] flex-col justify-end text-sm text-slate-600">
          Показано: <strong>{slice.length}</strong> из <strong>{filtered.length}</strong>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Время</th>
              <th className="px-4 py-3 font-medium">Автомат</th>
              <th className="px-4 py-3 font-medium">Литры</th>
              <th className="px-4 py-3 font-medium">Сумма</th>
              <th className="px-4 py-3 font-medium">Оплата</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((t) => {
              const m = machines.find((x) => x.id === t.machineId);
              return (
                <tr key={t.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{t.id}</td>
                  <td className="px-4 py-3 text-slate-800">{formatDateTime(t.at)}</td>
                  <td className="px-4 py-3 text-slate-800">{m?.name ?? t.machineId}</td>
                  <td className="px-4 py-3">{t.liters}</td>
                  <td className="px-4 py-3 font-medium">{formatRub(t.amount)}</td>
                  <td className="px-4 py-3 text-slate-700">
                    <span>{PAYMENT_LABELS[t.paymentMethod]}</span>
                    {t.clientCardMask ? (
                      <span className="ml-1 text-xs text-slate-500">{t.clientCardMask}</span>
                    ) : null}
                    {t.qrProvider ? (
                      <span className="ml-1 text-xs text-slate-500">{t.qrProvider}</span>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {visible < filtered.length ? (
        <button
          type="button"
          onClick={() => setVisible((v) => v + 25)}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
        >
          Показать ещё
        </button>
      ) : null}
    </div>
  );
}
