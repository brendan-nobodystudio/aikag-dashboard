"use client";

import {
  buildCallLogsQueryString,
  hasActiveFilters,
  type CallLogsParams,
} from "@/lib/call-logs-params";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";

interface CallLogsFiltersProps {
  params: CallLogsParams;
}

export function CallLogsFilters({ params }: CallLogsFiltersProps) {
  const router = useRouter();
  const showClear = hasActiveFilters(params);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const from = String(formData.get("from") ?? "").trim();
    const to = String(formData.get("to") ?? "").trim();
    const minDuration = String(formData.get("minDuration") ?? "").trim();
    const maxDuration = String(formData.get("maxDuration") ?? "").trim();

    const href = buildCallLogsQueryString({
      sort: params.sort,
      dir: params.dir,
      page: 1,
      from: from || undefined,
      to: to || undefined,
      minDuration: minDuration ? Number(minDuration) : undefined,
      maxDuration: maxDuration ? Number(maxDuration) : undefined,
    });

    router.push(href);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-b border-zinc-200 bg-zinc-50 px-4 py-4"
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-zinc-700">From date</span>
          <input
            type="date"
            name="from"
            defaultValue={params.from ?? ""}
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-zinc-700">To date</span>
          <input
            type="date"
            name="to"
            defaultValue={params.to ?? ""}
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-zinc-700">
            Min duration (sec)
          </span>
          <input
            type="number"
            name="minDuration"
            min={0}
            step={1}
            placeholder="e.g. 30"
            defaultValue={
              params.minDuration != null ? String(params.minDuration) : ""
            }
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-zinc-700">
            Max duration (sec)
          </span>
          <input
            type="number"
            name="maxDuration"
            min={0}
            step={1}
            placeholder="e.g. 300"
            defaultValue={
              params.maxDuration != null ? String(params.maxDuration) : ""
            }
            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>

        <div className="flex items-end gap-2">
          <button
            type="submit"
            className="inline-flex h-10 flex-1 items-center justify-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800"
          >
            Apply filters
          </button>
          {showClear ? (
            <Link
              href={buildCallLogsQueryString({
                sort: params.sort,
                dir: params.dir,
                page: 1,
              })}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
            >
              Clear
            </Link>
          ) : null}
        </div>
      </div>
    </form>
  );
}
