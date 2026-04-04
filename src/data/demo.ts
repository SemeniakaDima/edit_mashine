import type { ClientCard, Machine, PaymentMethod, Transaction } from "../lib/types";

export const machines: Machine[] = [
  {
    id: "vm-01",
    name: "Автомат «Ленинский»",
    address: "г. Москва, ул. Ленина, 12 (у входа в ЖК)",
    status: "online",
    tankLiters: 182,
    tankCapacityLiters: 500,
    pricePerLiter: 8,
    lastHeartbeat: new Date(Date.now() - 2 * 60_000).toISOString(),
  },
  {
    id: "vm-02",
    name: "Автомат «Мира»",
    address: "г. Москва, пр-т Мира, 3, остановка «Поликлиника»",
    status: "online",
    tankLiters: 94,
    tankCapacityLiters: 500,
    pricePerLiter: 9,
    lastHeartbeat: new Date(Date.now() - 8 * 60_000).toISOString(),
  },
  {
    id: "vm-03",
    name: "Автомат «Сосны»",
    address: "г. Химки, ЖК Сосны, корп. 2, парковка",
    status: "maintenance",
    tankLiters: 220,
    tankCapacityLiters: 500,
    pricePerLiter: 8.5,
    lastHeartbeat: new Date(Date.now() - 6 * 60 * 60_000).toISOString(),
  },
  {
    id: "vm-04",
    name: "Автомат «Водник»",
    address: "г. Москва, ТЦ Водник, -1 этаж, возле лифта",
    status: "offline",
    tankLiters: 38,
    tankCapacityLiters: 500,
    pricePerLiter: 10,
    lastHeartbeat: new Date(Date.now() - 26 * 60 * 60_000).toISOString(),
  },
  {
    id: "vm-05",
    name: "Автомат «Склад»",
    address: "г. Мытищи, ул. Промышленная, 7 (территория базы)",
    status: "online",
    tankLiters: 310,
    tankCapacityLiters: 600,
    pricePerLiter: 7.5,
    lastHeartbeat: new Date(Date.now() - 1 * 60_000).toISOString(),
  },
];

export const clientCards: ClientCard[] = [
  { id: "c-01", mask: "**** 1824", holder: "Иванова А.П.", balanceRub: 420 },
  { id: "c-02", mask: "**** 9031", holder: "Петров С.В.", balanceRub: 115 },
  { id: "c-03", mask: "**** 4412", holder: "ООО «Чистая капля»", balanceRub: 2800 },
  { id: "c-04", mask: "**** 7780", holder: "Сидорова М.И.", balanceRub: 0 },
  { id: "c-05", mask: "**** 2219", holder: "Козлов Д.Е.", balanceRub: 640 },
  { id: "c-06", mask: "**** 6654", holder: "ЖСК «Родник»", balanceRub: 15200 },
  { id: "c-07", mask: "**** 0098", holder: "Никифоров П.А.", balanceRub: 88 },
  { id: "c-08", mask: "**** 3341", holder: "Кафе «У фонтана»", balanceRub: 950 },
];

const methodRotation: PaymentMethod[] = [
  "bills",
  "coins",
  "client_card",
  "terminal",
  "qr",
];

const qrProviders = ["СБП", "ЮKassa", "Тинькофф QR"] as const;

function machineById(id: string): Machine {
  const m = machines.find((x) => x.id === id);
  if (!m) throw new Error(`Unknown machine ${id}`);
  return m;
}

function buildTransactions(): Transaction[] {
  const now = Date.now();
  const ids = ["vm-01", "vm-02", "vm-03", "vm-04", "vm-05"] as const;
  const litersPattern = [5, 10, 12.5, 15, 19, 20, 25, 7.5, 11, 18];
  const out: Transaction[] = [];

  for (let i = 0; i < 54; i++) {
    const machineId = ids[i % ids.length];
    const m = machineById(machineId);
    const liters = litersPattern[i % litersPattern.length];
    const amount = Math.round(liters * m.pricePerLiter * 100) / 100;
    const paymentMethod = methodRotation[i % methodRotation.length];
    const hoursBack = (i * 5 + (i % 7)) % (14 * 24);
    const at = new Date(now - hoursBack * 60 * 60_000).toISOString();

    const tx: Transaction = {
      id: `tx-${String(i + 1).padStart(4, "0")}`,
      machineId,
      at,
      liters,
      amount,
      paymentMethod,
    };

    if (paymentMethod === "client_card") {
      const card = clientCards[i % clientCards.length];
      tx.clientCardMask = card.mask;
    }
    if (paymentMethod === "qr") {
      tx.qrProvider = qrProviders[i % qrProviders.length];
    }

    out.push(tx);
  }

  return out.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
}

export const transactions: Transaction[] = buildTransactions();
