import type { MachineStatus } from "../lib/types";
import { MACHINE_STATUS_LABELS } from "../lib/types";

const styles: Record<MachineStatus, string> = {
  online: "bg-emerald-500/10 text-emerald-900 ring-emerald-500/25",
  offline: "bg-zinc-100 text-zinc-600 ring-zinc-300/40",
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
            ? "live-pulse bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.55)]"
            : status === "offline"
              ? "bg-zinc-400"
              : "bg-amber-500"
        }`}
        aria-hidden
      />
      {MACHINE_STATUS_LABELS[status]}
    </span>
  );
}
