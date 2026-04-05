import type { MachineStatus } from "../lib/types";
import { MACHINE_STATUS_LABELS } from "../lib/types";

const styles: Record<MachineStatus, string> = {
  online: "bg-emerald-500/10 text-emerald-800 ring-emerald-500/25",
  offline: "bg-slate-100 text-slate-600 ring-slate-400/20",
  maintenance: "bg-amber-500/10 text-amber-900 ring-amber-500/25",
};

export function StatusBadge({ status }: { status: MachineStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ring-1 ring-inset ${styles[status]}`}
    >
      <span
        className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
          status === "online"
            ? "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]"
            : status === "offline"
              ? "bg-slate-400"
              : "bg-amber-500"
        }`}
        aria-hidden
      />
      {MACHINE_STATUS_LABELS[status]}
    </span>
  );
}
