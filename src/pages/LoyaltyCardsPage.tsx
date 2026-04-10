import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { customers, loyaltyCards } from "../data/demo";
import { formatRub } from "../lib/format";

export function LoyaltyCardsPage() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    if (!q) return loyaltyCards;
    return loyaltyCards.filter((card) => {
      const cust = customers.find((c) => c.id === card.customerId);
      return (
        card.id.toLowerCase().includes(q) ||
        card.mask.toLowerCase().includes(q) ||
        cust?.name.toLowerCase().includes(q) ||
        card.customerId.toLowerCase().includes(q)
      );
    });
  }, [q]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Карты лояльности"
        subtitle="RFID / абонементные карты (loyalty_cards), привязка к клиенту и демо-баланс."
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((card) => {
          const cust = customers.find((c) => c.id === card.customerId);
          const blocked = card.status === "blocked";
          return (
            <article
              key={card.id}
              className={`surface-card group relative overflow-hidden p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                blocked ? "opacity-90" : ""
              }`}
            >
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-emerald-400/15 blur-2xl transition-opacity group-hover:opacity-100"
                aria-hidden
              />
              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-zinc-400">{card.mask}</p>
                  <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-zinc-900">
                    {cust?.name ?? card.customerId}
                  </h2>
                  <p className="mt-1 text-xs text-zinc-500">{cust?.phone ?? ""}</p>
                </div>
                <div
                  className="flex h-10 w-14 shrink-0 rounded-lg bg-gradient-to-br from-amber-100 to-amber-200/90 shadow-inner ring-1 ring-amber-200/60"
                  aria-hidden
                />
              </div>
              <div className="relative mt-5 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${
                    blocked
                      ? "bg-red-50 text-red-800 ring-red-200"
                      : "bg-emerald-50 text-emerald-800 ring-emerald-200/80"
                  }`}
                >
                  {blocked ? "Заблокирована" : "Активна"}
                </span>
                <span className="font-mono text-[10px] text-zinc-400">{card.id}</span>
              </div>
              <div className="relative mt-6 border-t border-zinc-100 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">Баланс</p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-zinc-900">
                  {formatRub(card.balanceRub)}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
