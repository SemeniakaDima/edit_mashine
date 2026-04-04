import type { PaymentMethod } from "../lib/types";
import { PAYMENT_LABELS } from "../lib/types";

export function PaymentBar({
  byMethod,
  total,
}: {
  byMethod: Record<PaymentMethod, number>;
  total: number;
}) {
  const methods = Object.keys(byMethod) as PaymentMethod[];
  if (total <= 0) {
    return <p className="text-sm text-slate-500">Нет данных за выбранный период.</p>;
  }

  return (
    <div className="space-y-3">
      {methods.map((m) => {
        const v = byMethod[m];
        const pct = Math.round((v / total) * 1000) / 10;
        return (
          <div key={m}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium text-slate-700">{PAYMENT_LABELS[m]}</span>
              <span className="text-slate-500">{pct}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-sky-500 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
