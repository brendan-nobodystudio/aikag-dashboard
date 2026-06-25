export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

export type PageSizeOption = (typeof PAGE_SIZE_OPTIONS)[number];

export function parsePageSizeParam(value: string | undefined): PageSizeOption {
  const parsed = Number(value);

  if (PAGE_SIZE_OPTIONS.includes(parsed as PageSizeOption)) {
    return parsed as PageSizeOption;
  }

  return DEFAULT_PAGE_SIZE;
}

export function getPageFromParam(pageParam: string | undefined): number {
  const parsed = Number(pageParam);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }

  return Math.floor(parsed);
}

export function getTotalPages(totalCount: number, pageSize: number): number {
  return Math.max(1, Math.ceil(totalCount / pageSize));
}

export function clampPage(page: number, totalPages: number): number {
  return Math.min(Math.max(1, page), totalPages);
}

export function getPageRange(page: number, pageSize: number, totalCount: number) {
  if (totalCount === 0) {
    return { start: 0, end: 0, from: 0, to: -1 };
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  return {
    start: from + 1,
    end: Math.min(page * pageSize, totalCount),
    from,
    to,
  };
}
