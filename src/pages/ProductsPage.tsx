import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { PageHeader } from "../components/PageHeader";
import { products } from "../data/demo";
import { formatRub } from "../lib/format";

export function ProductsPage() {
  const { search } = useOutletContext<LayoutOutletContext>();
  const q = search.trim().toLowerCase();

  const rows = useMemo(() => {
    if (!q) return products;
    return products.filter(
      (p) =>
        p.id.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q),
    );
  }, [q]);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Продукты"
        subtitle="Каталог SKU для вендинговой линии привозной воды. Сейчас в продаже один активный продукт."
      />

      <div className="surface-table-wrap">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="table-head text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="px-5 py-3.5">SKU / ID</th>
              <th className="px-5 py-3.5">Название</th>
              <th className="px-5 py-3.5">Ед.</th>
              <th className="px-5 py-3.5 text-right">Базовая цена / л</th>
              <th className="px-5 py-3.5">Статус</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 bg-white">
            {rows.map((p) => (
              <tr key={p.id} className="transition-colors hover:bg-zinc-50/90">
                <td className="px-5 py-4">
                  <span className="font-mono text-xs text-zinc-600">{p.sku}</span>
                  <div className="text-xs text-zinc-400">{p.id}</div>
                </td>
                <td className="px-5 py-4">
                  <div className="font-semibold text-zinc-900">{p.name}</div>
                  {p.description ? (
                    <div className="mt-1 max-w-md text-xs text-zinc-500">{p.description}</div>
                  ) : null}
                </td>
                <td className="px-5 py-4 text-zinc-600">{p.unit}</td>
                <td className="px-5 py-4 text-right font-medium tabular-nums text-zinc-900">
                  {formatRub(p.defaultPricePerLiter)}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                      p.active
                        ? "bg-emerald-500/10 text-emerald-800 ring-emerald-500/25"
                        : "bg-zinc-100 text-zinc-600 ring-zinc-300/50"
                    }`}
                  >
                    {p.active ? "Активен" : "Неактивен"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
