export type PaymentMethod =
  | "bills"
  | "coins"
  | "client_card"
  | "terminal"
  | "qr";

export type MachineStatus = "online" | "offline" | "maintenance";

export interface Product {
  id: string;
  name: string;
  sku: string;
  unit: string;
  description?: string;
  defaultPricePerLiter: number;
  active: boolean;
}

export interface Machine {
  id: string;
  name: string;
  address: string;
  status: MachineStatus;
  tankLiters: number;
  tankCapacityLiters: number;
  pricePerLiter: number;
  lastHeartbeat: string;
  productId: string;
}

export interface Customer {
  id: string;
  name: string;
  type: "individual" | "organization";
  phone?: string;
  email?: string;
  address?: string;
  note?: string;
}

export interface LoyaltyCard {
  id: string;
  mask: string;
  customerId: string;
  balanceRub: number;
  status: "active" | "blocked";
}

export interface Transaction {
  id: string;
  machineId: string;
  productId: string;
  at: string;
  liters: number;
  amount: number;
  paymentMethod: PaymentMethod;
  customerId?: string;
  loyaltyCardId?: string;
  clientCardMask?: string;
  qrProvider?: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  phone: string;
  email?: string;
  active: boolean;
}

export interface DeliveryRoute {
  id: string;
  name: string;
  code: string;
  machineIds: string[];
  responsibleEmployeeId: string;
  schedule: string;
}

export type MaintenanceStatus = "open" | "in_progress" | "done";
export type MaintenanceType = "preventive" | "repair" | "refill_audit";

export interface MaintenanceRecord {
  id: string;
  machineId: string;
  openedAt: string;
  closedAt?: string;
  type: MaintenanceType;
  status: MaintenanceStatus;
  summary: string;
  assigneeEmployeeId?: string;
}

export interface FinancePeriod {
  id: string;
  periodStart: string;
  periodEnd: string;
  revenueRub: number;
  expensesRub: number;
  netRub: number;
  note?: string;
}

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

export const CUSTOMER_TYPE_LABELS: Record<Customer["type"], string> = {
  individual: "Физлицо",
  organization: "Организация",
};

export const MAINTENANCE_TYPE_LABELS: Record<MaintenanceType, string> = {
  preventive: "Профилактика",
  repair: "Ремонт",
  refill_audit: "Ревизия пополнения",
};

export const MAINTENANCE_STATUS_LABELS: Record<MaintenanceStatus, string> = {
  open: "Открыто",
  in_progress: "В работе",
  done: "Закрыто",
};
