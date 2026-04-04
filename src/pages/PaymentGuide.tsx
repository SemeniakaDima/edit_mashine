import { PAYMENT_LABELS, type PaymentMethod } from "../lib/types";

const details: Record<PaymentMethod, string> = {
  bills:
    "Приём купюр через купюроприёмник. Инкассация по регламенту; контроль джаммов и сдачи в интерфейсе терминала автомата.",
  coins:
    "Монетоприёмник с трубкой и хоппером. Подходит для мелких покупок; рекомендуется синхронизировать с инкассацией.",
  client_card:
    "Бесконтактная или прокси-карта клиента: списание с предоплаченного баланса или литража. Привязка к договору или абонементу.",
  terminal:
    "Эквайринг (карты МИР/Visa/MC) через внешний POS. Подтверждение оплаты по слипу/онлайн до отпуска воды.",
  qr:
    "Оплата по динамическому QR (СБП, агрегатор). Клиент сканирует код в приложении банка; статус приходит на автомат по API.",
};

export function PaymentGuide() {
  const order: PaymentMethod[] = ["bills", "coins", "client_card", "terminal", "qr"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Способы оплаты</h1>
        <p className="mt-1 text-sm text-slate-600">
          Краткий справочник для оператора: как работает каждый канал на вендинге привозной воды.
        </p>
      </div>

      <ul className="space-y-4">
        {order.map((key) => (
          <li
            key={key}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">{PAYMENT_LABELS[key]}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{details[key]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
