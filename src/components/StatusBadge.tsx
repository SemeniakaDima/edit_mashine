import type { MachineStatus } from "../lib/types";
import { MACHINE_STATUS_LABELS } from "../lib/types";

const styles: Record<MachineStatus, string> = {
  online: "bg-emerald-100 text-emerald-800",
  offline: "bg-slate-200 text-slate-700",
  maintenance: "bg-amber-100 text-amber-900",
};

export function StatusBadge({ status }: { status: MachineStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}
    >
      {MACHINE_STATUS_LABELS[status]}
    </span>
  );
}
