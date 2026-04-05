import type { PaymentMethod } from "../lib/types";
import { PAYMENT_LABELS } from "../lib/types";

const barGradients: Record<PaymentMethod, string> = {
  bills: "linear-gradient(90deg, #0d9488, #14b8a6)",
  coins: "linear-gradient(90deg, #0891b2, #22d3ee)",
  client_card: "linear-gradient(90deg, #6366f1, #818cf8)",
  terminal: "linear-gradient(90deg, #7c3aed, #a78bfa)",
  qr: "linear-gradient(90deg, #c2410c, #ea580c)",
};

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
    <div className="space-y-4">
      {methods.map((m) => {
        const v = byMethod[m];
        const pct = Math.round((v / total) * 1000) / 10;
        return (
          <div key={m}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span className="font-medium text-slate-700">{PAYMENT_LABELS[m]}</span>
              <span className="tabular-nums text-slate-500">{pct}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-900/5">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${pct}%`,
                  background: barGradients[m],
                  boxShadow: "0 0 12px rgba(13, 148, 136, 0.25)",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
