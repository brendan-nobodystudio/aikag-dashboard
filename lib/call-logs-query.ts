import type { CallLogsParams } from "@/lib/call-logs-params";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type QueryBuilder = any;

function applyDurationMinFilter(query: QueryBuilder, minSeconds: number) {
  const minMs = minSeconds * 1000;
  return query.or(`duration.gte.${minSeconds},duration.gte.${minMs}`);
}

function applyDurationMaxFilter(query: QueryBuilder, maxSeconds: number) {
  const maxMs = maxSeconds * 1000;
  return query.or(`duration.lte.${maxSeconds},duration.lte.${maxMs}`);
}

export function applyCallLogsFilters(
  query: QueryBuilder,
  params: CallLogsParams,
): QueryBuilder {
  let nextQuery = query;

  if (params.from) {
    nextQuery = nextQuery.gte("call_start", `${params.from}T00:00:00.000Z`);
  }

  if (params.to) {
    nextQuery = nextQuery.lte("call_start", `${params.to}T23:59:59.999Z`);
  }

  if (params.minDuration != null) {
    nextQuery = applyDurationMinFilter(nextQuery, params.minDuration);
  }

  if (params.maxDuration != null) {
    nextQuery = applyDurationMaxFilter(nextQuery, params.maxDuration);
  }

  return nextQuery;
}

export function applyCallLogsSort(
  query: QueryBuilder,
  params: CallLogsParams,
): QueryBuilder {
  const ascending = params.dir === "asc";

  if (params.sort === "phone_number") {
    return query
      .order("phone_number", {
        ascending,
        foreignTable: "aikag_users",
        nullsFirst: false,
      })
      .order("call_start", { ascending: false, nullsFirst: false });
  }

  if (params.sort === "call_start") {
    return query
      .order("call_start", { ascending, nullsFirst: false })
      .order("created_at", { ascending });
  }

  return query.order(params.sort, {
    ascending,
    nullsFirst: false,
  });
}
