export type PaymentMethod =
  | "bills"
  | "coins"
  | "client_card"
  | "terminal"
  | "qr";

export type MachineStatus = "online" | "offline" | "maintenance";

export interface Machine {
  id: string;
  name: string;
  address: string;
  status: MachineStatus;
  tankLiters: number;
  tankCapacityLiters: number;
  pricePerLiter: number;
  lastHeartbeat: string;
}

export interface Transaction {
  id: string;
  machineId: string;
  at: string;
  liters: number;
  amount: number;
  paymentMethod: PaymentMethod;
  clientCardMask?: string;
  qrProvider?: string;
}

export interface ClientCard {
  id: string;
  mask: string;
  holder: string;
  balanceRub: number;
}

export const PRODUCT = {
  name: "Привозная вода",
  unit: "л",
} as const;

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  bills: "Купюры",
  coins: "Монеты",
  client_card: "Карта клиента",
  terminal: "Банковский терминал",
  qr: "QR-оплата",
};

export const MACHINE_STATUS_LABELS: Record<MachineStatus, string> = {
  online: "Онлайн",
  offline: "Офлайн",
  maintenance: "Обслуживание",
};
