import type { PaymentMethod } from "../lib/types";
import { PAYMENT_LABELS } from "../lib/types";

/* Один акцент Emerald: оттенки одного ряда (Stitch / Taste) */
const barGradients: Record<PaymentMethod, string> = {
  bills: "linear-gradient(90deg, #047857, #10b981)",
  coins: "linear-gradient(90deg, #059669, #34d399)",
  client_card: "linear-gradient(90deg, #065f46, #6ee7b7)",
  terminal: "linear-gradient(90deg, #064e3b, #10b981)",
  qr: "linear-gradient(90deg, #022c22, #059669)",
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
    return <p className="text-sm text-zinc-500">Нет данных за выбранный период.</p>;
  }

  return (
    <div className="space-y-4">
      {methods.map((m) => {
        const v = byMethod[m];
        const pct = Math.round((v / total) * 1000) / 10;
        return (
          <div key={m}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span className="font-medium text-zinc-700">{PAYMENT_LABELS[m]}</span>
              <span className="tabular-nums text-zinc-500">{pct}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-zinc-100 ring-1 ring-zinc-900/5">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${pct}%`,
                  background: barGradients[m],
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
