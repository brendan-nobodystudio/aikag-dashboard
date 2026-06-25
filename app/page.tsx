import { CallLogsSection } from "@/components/call-logs-section";
import { Pagination } from "@/components/pagination";
import { StatCard } from "@/components/stat-card";
import {
  applyCallLogsFilters,
  applyCallLogsSort,
} from "@/lib/call-logs-query";
import {
  hasActiveFilters,
  parseCallLogsParams,
} from "@/lib/call-logs-params";
import { formatCurrency } from "@/lib/format";
import { clampPage, getPageRange, getTotalPages } from "@/lib/pagination";
import { createServerClient, getSupabaseConfig } from "@/lib/supabase/server";
import type { Conversation } from "@/types/conversation";

export const dynamic = "force-dynamic";

async function getDashboardStats(params: ReturnType<typeof parseCallLogsParams>) {
  const supabase = createServerClient();

  if (!supabase) {
    return {
      error: "missing_env" as const,
      totalCalls: 0,
      totalCost: 0,
    };
  }

  let countQuery = supabase
    .from("aikag_conversations")
    .select("*", { count: "exact", head: true });

  let costQuery = supabase.from("aikag_conversations").select("call_cost");

  countQuery = applyCallLogsFilters(countQuery, params);
  costQuery = applyCallLogsFilters(costQuery, params);

  const [countResult, costResult] = await Promise.all([countQuery, costQuery]);

  if (countResult.error) {
    return {
      error: countResult.error.message,
      totalCalls: 0,
      totalCost: 0,
    };
  }

  if (costResult.error) {
    return {
      error: costResult.error.message,
      totalCalls: countResult.count ?? 0,
      totalCost: 0,
    };
  }

  const totalCost = (costResult.data ?? []).reduce(
    (sum, row) => sum + (Number(row.call_cost) || 0),
    0,
  );

  return {
    error: null,
    totalCalls: countResult.count ?? 0,
    totalCost,
  };
}

async function getCallLogsPage(params: ReturnType<typeof parseCallLogsParams>) {
  const supabase = createServerClient();

  if (!supabase) {
    return {
      error: "missing_env" as const,
      conversations: [] as Conversation[],
      totalCount: 0,
    };
  }

  let totalCountQuery = supabase
    .from("aikag_conversations")
    .select("*", { count: "exact", head: true });

  totalCountQuery = applyCallLogsFilters(totalCountQuery, params);

  const totalCountResult = await totalCountQuery;

  if (totalCountResult.error) {
    return {
      error: totalCountResult.error.message,
      conversations: [] as Conversation[],
      totalCount: 0,
    };
  }

  const totalCount = totalCountResult.count ?? 0;
  const totalPages = getTotalPages(totalCount, params.pageSize);
  const currentPage = clampPage(params.page, totalPages);
  const { from, to } = getPageRange(
    currentPage,
    params.pageSize,
    totalCount,
  );

  let dataQuery = supabase
    .from("aikag_conversations")
    .select("*, aikag_users(phone_number)");

  dataQuery = applyCallLogsFilters(dataQuery, params);
  dataQuery = applyCallLogsSort(dataQuery, params);

  const { data, error } = await dataQuery.range(from, to);

  if (error) {
    return {
      error: error.message,
      conversations: [] as Conversation[],
      totalCount,
    };
  }

  return {
    error: null,
    conversations: (data ?? []) as Conversation[],
    totalCount,
    currentPage,
    totalPages,
  };
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const rawParams = await searchParams;
  const params = parseCallLogsParams(rawParams);
  const { url, key } = getSupabaseConfig();

  const [stats, pageData] = await Promise.all([
    getDashboardStats(params),
    getCallLogsPage(params),
  ]);

  const error = stats.error ?? pageData.error;
  const conversations = pageData.conversations;
  const totalCount = pageData.totalCount;
  const currentPage = pageData.currentPage ?? params.page;
  const totalPages =
    pageData.totalPages ?? getTotalPages(totalCount, params.pageSize);
  const filtersActive = hasActiveFilters(params);

  return (
    <div className="min-h-full bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
            Nobody Studios
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900">
            Call Logs Dashboard
          </h1>
          <p className="mt-2 text-zinc-600">
            Live data from your Supabase `aikag_conversations` table.
          </p>
        </header>

        {error === "missing_env" ? (
          <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 px-6 py-4 text-amber-900">
            <p className="font-medium">Supabase is not connected yet</p>
            <p className="mt-2 text-sm text-amber-800">
              Add your project credentials to{" "}
              <code className="rounded bg-amber-100 px-1.5 py-0.5">
                .env.local
              </code>{" "}
              using the values from your Supabase dashboard:
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-white/70 p-3 text-xs text-zinc-800">
              {`NEXT_PUBLIC_SUPABASE_URL=${url ?? "your-project-url"}
NEXT_PUBLIC_SUPABASE_ANON_KEY=${key ?? "your-anon-key"}`}
            </pre>
          </div>
        ) : null}

        {error && error !== "missing_env" ? (
          <div className="mb-8 rounded-xl border border-rose-200 bg-rose-50 px-6 py-4 text-rose-900">
            <p className="font-medium">Could not load call logs</p>
            <p className="mt-2 text-sm">{error}</p>
          </div>
        ) : null}

        <section className="mb-8 grid gap-4 sm:grid-cols-2">
          <StatCard
            label="Total calls"
            value={stats.totalCalls.toLocaleString()}
            hint={
              filtersActive
                ? "Matching current filters"
                : "All conversations in the table"
            }
          />
          <StatCard
            label="Total cost"
            value={formatCurrency(stats.totalCost)}
            hint={
              filtersActive
                ? "Sum of call_cost for filtered calls"
                : "Sum of call_cost across all calls"
            }
          />
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-zinc-900">Call details</h2>
            <p className="text-sm text-zinc-500">
              {totalCount.toLocaleString()} record{totalCount === 1 ? "" : "s"}
              {filtersActive ? " (filtered)" : ""}
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
            <CallLogsSection conversations={conversations} params={params} />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalCount={totalCount}
              pageSize={params.pageSize}
              params={params}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
