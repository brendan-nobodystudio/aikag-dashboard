import {
  buildCallLogsQueryString,
  getNextSortDirection,
  type CallLogsParams,
  type SortColumn,
} from "@/lib/call-logs-params";
import Link from "next/link";

interface SortableHeaderProps {
  label: string;
  column: SortColumn;
  params: CallLogsParams;
}

export function SortableHeader({ label, column, params }: SortableHeaderProps) {
  const isActive = params.sort === column;
  const nextDir = getNextSortDirection(column, params.sort, params.dir);
  const href = buildCallLogsQueryString({
    ...params,
    sort: column,
    dir: nextDir,
    page: 1,
  });

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1 transition hover:text-zinc-900 ${
        isActive ? "font-semibold text-zinc-900" : "text-zinc-500"
      }`}
    >
      <span>{label}</span>
      <span
        className={`text-xs ${
          isActive ? "text-blue-600" : "text-zinc-300 group-hover:text-zinc-400"
        }`}
        aria-hidden
      >
        {isActive ? (params.dir === "asc" ? "↑" : "↓") : "↕"}
      </span>
    </Link>
  );
}
