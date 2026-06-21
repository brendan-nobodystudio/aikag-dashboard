import type { ConversationStatus } from "@/types/conversation";

const statusStyles: Record<ConversationStatus, string> = {
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  in_progress: "bg-amber-50 text-amber-700 ring-amber-600/20",
  dropped: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

const statusLabels: Record<ConversationStatus, string> = {
  completed: "Completed",
  in_progress: "In progress",
  dropped: "Dropped",
};

export function StatusBadge({ status }: { status: ConversationStatus | null }) {
  if (!status) {
    return <span className="text-zinc-400">—</span>;
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
