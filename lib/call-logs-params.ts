import {
  DEFAULT_PAGE_SIZE,
  getPageFromParam,
  parsePageSizeParam,
  type PageSizeOption,
} from "@/lib/pagination";

export type SortColumn =
  | "call_start"
  | "duration"
  | "call_cost"
  | "phone_number";

export type SortDirection = "asc" | "desc";

export interface CallLogsParams {
  page: number;
  pageSize: PageSizeOption;
  from?: string;
  to?: string;
  minDuration?: number;
  maxDuration?: number;
  sort: SortColumn;
  dir: SortDirection;
}

const SORT_COLUMNS: SortColumn[] = [
  "call_start",
  "duration",
  "call_cost",
  "phone_number",
];

function parseDurationParam(value: string | undefined): number | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < 0) {
    return undefined;
  }

  return parsed;
}

function parseDateParam(value: string | undefined): string | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
}

export function parseCallLogsParams(
  searchParams: Record<string, string | undefined>,
): CallLogsParams {
  const sort = SORT_COLUMNS.includes(searchParams.sort as SortColumn)
    ? (searchParams.sort as SortColumn)
    : "call_start";

  const dir: SortDirection = searchParams.dir === "asc" ? "asc" : "desc";

  return {
    page: getPageFromParam(searchParams.page),
    pageSize: parsePageSizeParam(searchParams.pageSize),
    from: parseDateParam(searchParams.from),
    to: parseDateParam(searchParams.to),
    minDuration: parseDurationParam(searchParams.minDuration),
    maxDuration: parseDurationParam(searchParams.maxDuration),
    sort,
    dir,
  };
}

export function buildCallLogsQueryString(
  params: Partial<CallLogsParams> & { page?: number },
): string {
  const searchParams = new URLSearchParams();

  if (params.page && params.page > 1) {
    searchParams.set("page", String(params.page));
  }

  if (params.pageSize && params.pageSize !== DEFAULT_PAGE_SIZE) {
    searchParams.set("pageSize", String(params.pageSize));
  }

  if (params.from) {
    searchParams.set("from", params.from);
  }

  if (params.to) {
    searchParams.set("to", params.to);
  }

  if (params.minDuration != null) {
    searchParams.set("minDuration", String(params.minDuration));
  }

  if (params.maxDuration != null) {
    searchParams.set("maxDuration", String(params.maxDuration));
  }

  if (params.sort && params.sort !== "call_start") {
    searchParams.set("sort", params.sort);
  }

  if (params.dir) {
    searchParams.set("dir", params.dir);
  }

  const query = searchParams.toString();
  return query ? `/?${query}` : "/";
}

export function getNextSortDirection(
  column: SortColumn,
  currentSort: SortColumn,
  currentDir: SortDirection,
): SortDirection {
  if (currentSort === column) {
    return currentDir === "asc" ? "desc" : "asc";
  }

  return column === "call_start" ? "desc" : "asc";
}

export function hasActiveFilters(params: CallLogsParams): boolean {
  return Boolean(
    params.from ||
      params.to ||
      params.minDuration != null ||
      params.maxDuration != null,
  );
}
