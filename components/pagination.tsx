import { PageSizeSelect } from "@/components/page-size-select";
import {
  buildCallLogsQueryString,
  type CallLogsParams,
} from "@/lib/call-logs-params";
import Link from "next/link";
import type { ReactNode } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  params: CallLogsParams;
}

function PageButton({
  href,
  disabled,
  children,
}: {
  href: string;
  disabled: boolean;
  children: ReactNode;
}) {
  if (disabled) {
    return (
      <span className="inline-flex h-9 items-center rounded-lg border border-zinc-200 px-3 text-sm font-medium text-zinc-300">
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className="inline-flex h-9 items-center rounded-lg border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
    >
      {children}
    </Link>
  );
}

export function Pagination({
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  params,
}: PaginationProps) {
  if (totalCount === 0) {
    return null;
  }

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalCount);
  const prevHref = buildCallLogsQueryString({
    ...params,
    page: currentPage - 1,
  });
  const nextHref = buildCallLogsQueryString({
    ...params,
    page: currentPage + 1,
  });

  return (
    <div className="flex flex-col gap-3 border-t border-zinc-200 bg-zinc-50 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <p className="text-sm text-zinc-600">
          Showing{" "}
          <span className="font-medium text-zinc-900">
            {start.toLocaleString()}–{end.toLocaleString()}
          </span>{" "}
          of{" "}
          <span className="font-medium text-zinc-900">
            {totalCount.toLocaleString()}
          </span>{" "}
          calls
        </p>
        <PageSizeSelect params={params} />
      </div>

      <div className="flex items-center gap-3">
        <PageButton href={prevHref} disabled={currentPage <= 1}>
          Previous
        </PageButton>
        <span className="text-sm text-zinc-600">
          Page{" "}
          <span className="font-medium text-zinc-900">{currentPage}</span> of{" "}
          <span className="font-medium text-zinc-900">{totalPages}</span>
        </span>
        <PageButton href={nextHref} disabled={currentPage >= totalPages}>
          Next
        </PageButton>
      </div>
    </div>
  );
}
