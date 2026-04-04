import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { clientCards } from "../data/demo";
import { formatRub } from "../lib/format";

export function CardsPage() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    if (!q) return clientCards;
    return clientCards.filter(
      (c) =>
        c.id.toLowerCase().includes(q) ||
        c.mask.toLowerCase().includes(q) ||
        c.holder.toLowerCase().includes(q),
    );
  }, [q]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Карты клиентов</h1>
        <p className="mt-1 text-sm text-slate-600">
          RFID / абонементные карты для оплаты наливом (демо-баланс).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((c) => (
          <article
            key={c.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="text-xs font-medium uppercase text-slate-500">{c.mask}</div>
            <div className="mt-2 text-lg font-semibold text-slate-900">{c.holder}</div>
            <div className="mt-3 text-sm text-slate-600">
              Баланс: <span className="font-semibold text-slate-900">{formatRub(c.balanceRub)}</span>
            </div>
            <div className="mt-2 text-xs text-slate-400">{c.id}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
