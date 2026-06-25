"use client";

import {
  buildCallLogsQueryString,
  type CallLogsParams,
} from "@/lib/call-logs-params";
import { PAGE_SIZE_OPTIONS } from "@/lib/pagination";
import { useRouter } from "next/navigation";

interface PageSizeSelectProps {
  params: CallLogsParams;
}

export function PageSizeSelect({ params }: PageSizeSelectProps) {
  const router = useRouter();

  return (
    <label className="flex items-center gap-2 text-sm text-zinc-600">
      <span className="whitespace-nowrap">Rows per page</span>
      <select
        value={params.pageSize}
        onChange={(event) => {
          router.push(
            buildCallLogsQueryString({
              ...params,
              pageSize: Number(event.target.value) as CallLogsParams["pageSize"],
              page: 1,
            }),
          );
        }}
        className="h-9 rounded-lg border border-zinc-200 bg-white px-2.5 text-sm text-zinc-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
      >
        {PAGE_SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
    </label>
  );
}
