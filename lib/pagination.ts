export const PAGE_SIZE = 10;

export function getPageFromParam(pageParam: string | undefined): number {
  const parsed = Number(pageParam);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }

  return Math.floor(parsed);
}

export function getTotalPages(totalCount: number): number {
  return Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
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
