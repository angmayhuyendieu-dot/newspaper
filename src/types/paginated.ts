export type Paginated<T> = {
  items: Array<T>;
  page: number;
  pageSize: number;
  totalCount: number;
};

export type SortOption<T> = {
  sortKeys: Array<keyof T>;
  order: "asc" | "desc";
};

export type PaginatedRequest = {
  page?: number;
  pageSize: number;
};
