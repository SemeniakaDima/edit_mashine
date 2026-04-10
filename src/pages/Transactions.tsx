import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { machines, products, transactions } from "../data/demo";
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

const selectClass =
  "cursor-pointer rounded-2xl border border-zinc-200/90 bg-white px-3 py-2.5 text-sm text-zinc-800 shadow-sm outline-none transition-all duration-200 focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/15";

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
    <div className="space-y-8">
      <PageHeader
        title="Транзакции"
        subtitle="Фильтрация по автомату, способу оплаты и периоду. Данные обновляются из демо-фикстур."
      />

      <div className="surface-card flex flex-wrap gap-4 p-5 lg:gap-6">
        <div className="flex min-w-[160px] flex-col gap-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500" htmlFor="f-machine">
            Автомат
          </label>
          <select
            id="f-machine"
            value={machineId}
            onChange={(e) => setMachineId(e.target.value)}
            className={selectClass}
          >
            <option value={ALL}>Все</option>
            {machines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex min-w-[180px] flex-col gap-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500" htmlFor="f-pay">
            Оплата
          </label>
          <select
            id="f-pay"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as typeof ALL | PaymentMethod)}
            className={selectClass}
          >
            {paymentOptions.map((o) => (
              <option key={o.value || "all"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex min-w-[160px] flex-col gap-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500" htmlFor="f-period">
            Период
          </label>
          <select
            id="f-period"
            value={period}
            onChange={(e) => setPeriod(e.target.value as typeof period)}
            className={selectClass}
          >
            <option value="today">Сегодня</option>
            <option value="week">7 дней</option>
            <option value="all">Всё время</option>
          </select>
        </div>
        <div className="flex min-w-[200px] flex-1 flex-col justify-end text-sm text-zinc-600">
          Показано:{" "}
          <span className="font-semibold tabular-nums text-zinc-900">{slice.length}</span> из{" "}
          <span className="font-semibold tabular-nums text-zinc-900">{filtered.length}</span>
        </div>
      </div>

      <div className="surface-table-wrap">
        <table className="w-full min-w-[920px] text-left text-sm">
          <thead className="table-head text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="px-5 py-3.5">ID</th>
              <th className="px-5 py-3.5">Время</th>
              <th className="px-5 py-3.5">Автомат</th>
              <th className="px-5 py-3.5">Продукт</th>
              <th className="px-5 py-3.5">Литры</th>
              <th className="px-5 py-3.5 text-right">Сумма</th>
              <th className="px-5 py-3.5">Оплата</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white">
            {slice.map((t) => {
              const m = machines.find((x) => x.id === t.machineId);
              const p = products.find((x) => x.id === t.productId);
              return (
                <tr key={t.id} className="transition-colors hover:bg-zinc-50/90">
                  <td className="px-5 py-3.5 font-mono text-xs text-zinc-500">{t.id}</td>
                  <td className="px-5 py-3.5 text-zinc-700">{formatDateTime(t.at)}</td>
                  <td className="px-5 py-3.5 font-medium text-zinc-900">{m?.name ?? t.machineId}</td>
                  <td className="max-w-[120px] px-5 py-3.5 text-xs text-zinc-600">{p?.name ?? t.productId}</td>
                  <td className="px-5 py-3.5 tabular-nums text-zinc-700">{t.liters}</td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-zinc-900">
                    {formatRub(t.amount)}
                  </td>
                  <td className="px-5 py-3.5 text-zinc-700">
                    <span>{PAYMENT_LABELS[t.paymentMethod]}</span>
                    {t.clientCardMask ? (
                      <span className="ml-1.5 text-xs text-zinc-400">{t.clientCardMask}</span>
                    ) : null}
                    {t.qrProvider ? (
                      <span className="ml-1.5 text-xs text-zinc-400">{t.qrProvider}</span>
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
          className="cursor-pointer rounded-2xl bg-gradient-to-r from-emerald-700 to-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/15 transition-all duration-200 hover:from-emerald-600 hover:to-emerald-500 active:scale-[0.98]"
        >
          Показать ещё
        </button>
      ) : null}
    </div>
  );
}
