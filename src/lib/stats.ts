import type { Machine, PaymentMethod, Transaction } from "./types";

const MS_DAY = 86_400_000;

export function startOfLocalDayMs(now = Date.now()): number {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function isInLastDays(at: string, days: number, now = Date.now()): boolean {
  return new Date(at).getTime() >= now - days * MS_DAY;
}

export function filterTransactionsByPeriod(
  txs: Transaction[],
  period: "today" | "week" | "all",
  now = Date.now(),
): Transaction[] {
  if (period === "all") return txs;
  if (period === "today") {
    const start = startOfLocalDayMs(now);
    return txs.filter((t) => new Date(t.at).getTime() >= start);
  }
  return txs.filter((t) => isInLastDays(t.at, 7, now));
}

export function sumRevenue(txs: Transaction[]): number {
  return txs.reduce((s, t) => s + t.amount, 0);
}

export function sumLiters(txs: Transaction[]): number {
  return txs.reduce((s, t) => s + t.liters, 0);
}

export function countByPaymentMethod(txs: Transaction[]): Record<PaymentMethod, number> {
  const base: Record<PaymentMethod, number> = {
    bills: 0,
    coins: 0,
    client_card: 0,
    terminal: 0,
    qr: 0,
  };
  for (const t of txs) base[t.paymentMethod] += t.amount;
  return base;
}

export function revenueByMachine(
  txs: Transaction[],
  machines: Machine[],
): { machineId: string; name: string; amount: number }[] {
  const map = new Map<string, number>();
  for (const t of txs) map.set(t.machineId, (map.get(t.machineId) ?? 0) + t.amount);
  return machines.map((m) => ({
    machineId: m.id,
    name: m.name,
    amount: map.get(m.id) ?? 0,
  }));
}

export function onlineMachinesCount(machines: Machine[]): number {
  return machines.filter((m) => m.status === "online").length;
}

export function lastTransactionAtForMachine(
  machineId: string,
  txs: Transaction[],
): string | undefined {
  let latest: string | undefined;
  let latestMs = 0;
  for (const t of txs) {
    if (t.machineId !== machineId) continue;
    const ms = new Date(t.at).getTime();
    if (ms > latestMs) {
      latestMs = ms;
      latest = t.at;
    }
  }
  return latest;
}
