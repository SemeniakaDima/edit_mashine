import { PageHeader } from "../components/PageHeader";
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

const order: PaymentMethod[] = ["bills", "coins", "client_card", "terminal", "qr"];

const stepGradients = [
  "from-teal-500 to-emerald-400",
  "from-cyan-500 to-sky-400",
  "from-indigo-500 to-violet-400",
  "from-violet-500 to-fuchsia-400",
  "from-orange-500 to-amber-400",
] as const;

export function PaymentGuide() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Способы оплаты"
        subtitle="Справочник для оператора: как устроен каждый канал на линии привозной воды."
      />

      <ul className="space-y-4">
        {order.map((key, i) => (
          <li key={key} className="surface-card flex gap-5 p-6 lg:p-7">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-lg font-display font-semibold text-white shadow-lg shadow-slate-900/10 ${stepGradients[i]}`}
              aria-hidden
            >
              {i + 1}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-xl font-semibold text-slate-900">{PAYMENT_LABELS[key]}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{details[key]}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
