import type {
  Customer,
  DeliveryRoute,
  Employee,
  FinancePeriod,
  LoyaltyCard,
  Machine,
  MaintenanceRecord,
  PaymentMethod,
  Product,
  Transaction,
} from "../lib/types";

export const products: Product[] = [
  {
    id: "prd-water-1",
    name: "Привозная вода",
    sku: "WATER-BULK-01",
    unit: "л",
    description: "Налив в тару потребителя, один вид воды на линии.",
    defaultPricePerLiter: 8,
    active: true,
  },
  {
    id: "prd-water-2",
    name: "Привозная вода — премиум (резерв SKU)",
    sku: "WATER-BULK-02",
    unit: "л",
    description: "Резервный SKU для будущего расширения ассортимента.",
    defaultPricePerLiter: 12,
    active: false,
  },
];

export const customers: Customer[] = [
  {
    id: "cust-01",
    name: "Иванова Анна Петровна",
    type: "individual",
    phone: "+7 903 000-18-24",
    email: "ivanova.a@mail.ru",
    address: "г. Москва",
  },
  {
    id: "cust-02",
    name: "Петров Сергей Викторович",
    type: "individual",
    phone: "+7 916 000-90-31",
  },
  {
    id: "cust-03",
    name: "ООО «Чистая капля»",
    type: "organization",
    phone: "+7 495 000-44-12",
    email: "buh@chistaya-kaplya.ru",
    address: "г. Москва, ул. Промышленная, 1",
  },
  {
    id: "cust-04",
    name: "Сидорова Мария Игоревна",
    type: "individual",
    phone: "+7 977 000-77-80",
  },
  {
    id: "cust-05",
    name: "Козлов Дмитрий Евгеньевич",
    type: "individual",
    phone: "+7 925 000-22-19",
  },
  {
    id: "cust-06",
    name: "ЖСК «Родник»",
    type: "organization",
    phone: "+7 498 000-66-54",
    address: "г. Химки",
  },
  {
    id: "cust-07",
    name: "Никифоров Павел Андреевич",
    type: "individual",
    phone: "+7 999 000-00-98",
  },
  {
    id: "cust-08",
    name: "Кафе «У фонтана»",
    type: "organization",
    phone: "+7 903 000-33-41",
    address: "г. Мытищи",
  },
];

export const loyaltyCards: LoyaltyCard[] = [
  { id: "lc-01", mask: "**** 1824", customerId: "cust-01", balanceRub: 420, status: "active" },
  { id: "lc-02", mask: "**** 9031", customerId: "cust-02", balanceRub: 115, status: "active" },
  { id: "lc-03", mask: "**** 4412", customerId: "cust-03", balanceRub: 2800, status: "active" },
  { id: "lc-04", mask: "**** 7780", customerId: "cust-04", balanceRub: 0, status: "active" },
  { id: "lc-05", mask: "**** 2219", customerId: "cust-05", balanceRub: 640, status: "active" },
  { id: "lc-06", mask: "**** 6654", customerId: "cust-06", balanceRub: 15200, status: "active" },
  { id: "lc-07", mask: "**** 0098", customerId: "cust-07", balanceRub: 88, status: "blocked" },
  { id: "lc-08", mask: "**** 3341", customerId: "cust-08", balanceRub: 950, status: "active" },
];

export const employees: Employee[] = [
  {
    id: "emp-01",
    name: "Волков Илья Сергеевич",
    role: "Водитель-экспедитор",
    phone: "+7 903 111-22-33",
    email: "volkov@aqualedger.local",
    active: true,
  },
  {
    id: "emp-02",
    name: "Морозова Елена Викторовна",
    role: "Инженер по обслуживанию",
    phone: "+7 916 222-33-44",
    email: "morozova@aqualedger.local",
    active: true,
  },
  {
    id: "emp-03",
    name: "Тихонов Артём Павлович",
    role: "Инкассатор",
    phone: "+7 925 333-44-55",
    active: true,
  },
  {
    id: "emp-04",
    name: "Кузнецова Ольга Дмитриевна",
    role: "Оператор смены",
    phone: "+7 977 444-55-66",
    email: "kuznetsova@aqualedger.local",
    active: true,
  },
  {
    id: "emp-05",
    name: "Новиков Денис Игоревич",
    role: "Региональный менеджер",
    phone: "+7 495 555-66-77",
    email: "novikov@aqualedger.local",
    active: true,
  },
  {
    id: "emp-06",
    name: "Фёдоров Максим",
    role: "Водитель-экспедитор",
    phone: "+7 999 666-77-88",
    active: false,
  },
];

export const deliveryRoutes: DeliveryRoute[] = [
  {
    id: "route-01",
    name: "Север Москвы — кольцо",
    code: "MSK-N",
    machineIds: ["vm-01", "vm-02", "vm-04"],
    responsibleEmployeeId: "emp-01",
    schedule: "Пн, Ср, Пт — утро",
  },
  {
    id: "route-02",
    name: "Химки / Мытищи",
    code: "MO-HM",
    machineIds: ["vm-03", "vm-05"],
    responsibleEmployeeId: "emp-06",
    schedule: "Вт, Чт — день",
  },
  {
    id: "route-03",
    name: "Резерв / замещение",
    code: "RSV-01",
    machineIds: ["vm-01", "vm-02", "vm-03", "vm-04", "vm-05"],
    responsibleEmployeeId: "emp-05",
    schedule: "По заявкам",
  },
];

export const maintenanceRecords: MaintenanceRecord[] = [
  {
    id: "mnt-01",
    machineId: "vm-03",
    openedAt: new Date(Date.now() - 5 * 24 * 60 * 60_000).toISOString(),
    type: "repair",
    status: "in_progress",
    summary: "Замена насоса наливного узла, ожидание запчасти",
    assigneeEmployeeId: "emp-02",
  },
  {
    id: "mnt-02",
    machineId: "vm-01",
    openedAt: new Date(Date.now() - 20 * 24 * 60 * 60_000).toISOString(),
    closedAt: new Date(Date.now() - 18 * 24 * 60 * 60_000).toISOString(),
    type: "preventive",
    status: "done",
    summary: "Профилактика купюроприёмника, калибровка датчиков уровня",
    assigneeEmployeeId: "emp-02",
  },
  {
    id: "mnt-03",
    machineId: "vm-04",
    openedAt: new Date(Date.now() - 2 * 24 * 60 * 60_000).toISOString(),
    type: "repair",
    status: "open",
    summary: "Нет связи с терминалом, проверка SIM и питания",
    assigneeEmployeeId: "emp-02",
  },
  {
    id: "mnt-04",
    machineId: "vm-02",
    openedAt: new Date(Date.now() - 10 * 24 * 60 * 60_000).toISOString(),
    closedAt: new Date(Date.now() - 9 * 24 * 60 * 60_000).toISOString(),
    type: "refill_audit",
    status: "done",
    summary: "Сверка фактического остатка с учётом",
    assigneeEmployeeId: "emp-04",
  },
  {
    id: "mnt-05",
    machineId: "vm-05",
    openedAt: new Date(Date.now() - 40 * 24 * 60 * 60_000).toISOString(),
    closedAt: new Date(Date.now() - 39 * 24 * 60 * 60_000).toISOString(),
    type: "preventive",
    status: "done",
    summary: "Мойка бака, санация линии",
    assigneeEmployeeId: "emp-02",
  },
  {
    id: "mnt-06",
    machineId: "vm-01",
    openedAt: new Date(Date.now() - 1 * 24 * 60 * 60_000).toISOString(),
    type: "refill_audit",
    status: "open",
    summary: "Плановая инкассация и проверка монетоприёмника",
    assigneeEmployeeId: "emp-03",
  },
  {
    id: "mnt-07",
    machineId: "vm-02",
    openedAt: new Date(Date.now() - 60 * 24 * 60 * 60_000).toISOString(),
    closedAt: new Date(Date.now() - 59 * 24 * 60 * 60_000).toISOString(),
    type: "repair",
    status: "done",
    summary: "Замена экрана оператора",
    assigneeEmployeeId: "emp-02",
  },
];

export const financePeriods: FinancePeriod[] = [
  {
    id: "fin-2025-11",
    periodStart: "2025-11-01",
    periodEnd: "2025-11-30",
    revenueRub: 428_900,
    expensesRub: 112_400,
    netRub: 316_500,
    note: "Демо: месячная выгрузка",
  },
  {
    id: "fin-2025-12",
    periodStart: "2025-12-01",
    periodEnd: "2025-12-31",
    revenueRub: 501_200,
    expensesRub: 124_800,
    netRub: 376_400,
  },
  {
    id: "fin-2026-01",
    periodStart: "2026-01-01",
    periodEnd: "2026-01-31",
    revenueRub: 483_100,
    expensesRub: 119_000,
    netRub: 364_100,
  },
  {
    id: "fin-2026-02",
    periodStart: "2026-02-01",
    periodEnd: "2026-02-28",
    revenueRub: 512_750,
    expensesRub: 121_300,
    netRub: 391_450,
  },
  {
    id: "fin-2026-03",
    periodStart: "2026-03-01",
    periodEnd: "2026-03-31",
    revenueRub: 498_000,
    expensesRub: 118_600,
    netRub: 379_400,
  },
  {
    id: "fin-2026-04",
    periodStart: "2026-04-01",
    periodEnd: "2026-04-30",
    revenueRub: 156_200,
    expensesRub: 38_900,
    netRub: 117_300,
    note: "Текущий месяц (неполный период, демо)",
  },
];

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
    productId: "prd-water-1",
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
    productId: "prd-water-1",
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
    productId: "prd-water-1",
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
    productId: "prd-water-1",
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
    productId: "prd-water-1",
  },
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
  const productId = "prd-water-1";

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
      productId,
      at,
      liters,
      amount,
      paymentMethod,
    };

    if (paymentMethod === "client_card") {
      const card = loyaltyCards[i % loyaltyCards.length];
      tx.loyaltyCardId = card.id;
      tx.customerId = card.customerId;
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
