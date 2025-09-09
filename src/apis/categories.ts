import type { Category } from "../types/category.type";
import type {
  Paginated,
  PaginatedRequest,
  SortOption,
} from "../types/paginated";

export type GetCategoriesFilter = Partial<
  Omit<Category, "id" | "createdAt" | "updatedAt">
> & { pagination?: PaginatedRequest | null; sort?: SortOption<Category> };

export async function getCategories(
  filter?: GetCategoriesFilter,
): Promise<Paginated<Category>> {
  const page = filter?.pagination?.page || 1;
  const pageSize = filter?.pagination
    ? Math.min(filter.pagination.pageSize, categories.length)
    : categories.length;

  return {
    items: categories.slice(
      (page - 1) * pageSize,
      (page - 1) * pageSize + pageSize,
    ),
    page,
    pageSize,
    totalCount: categories.length,
  };
}

export const categories: Array<Category> = [
  {
    id: "1",
    slug: "politics",
    title: "Politics",
    description: null,
    parentId: null,
    createdAt: new Date("2025-01-02T08:30:00Z"),
    updatedAt: new Date("2025-01-05T10:45:00Z"),
  },
  {
    id: "2",
    slug: "business",
    title: "Business",
    description: null,
    parentId: null,
    createdAt: new Date("2025-01-04T11:20:00Z"),
    updatedAt: new Date("2025-01-04T11:20:00Z"),
  },
  {
    id: "3",
    slug: "corporate",
    title: "Corporate",
    description: null,
    parentId: null,
    createdAt: new Date("2025-01-07T09:00:00Z"),
    updatedAt: new Date("2025-01-12T15:10:00Z"),
  },
  {
    id: "4",
    slug: "sports",
    title: "Sports",
    description: null,
    parentId: null,
    createdAt: new Date("2025-01-10T17:40:00Z"),
    updatedAt: new Date("2025-01-10T17:40:00Z"),
  },
  {
    id: "5",
    slug: "health",
    title: "Health",
    description: null,
    parentId: null,
    createdAt: new Date("2025-01-14T07:25:00Z"),
    updatedAt: new Date("2025-01-18T09:35:00Z"),
  },
  {
    id: "6",
    slug: "education",
    title: "Education",
    description: null,
    parentId: null,
    createdAt: new Date("2025-01-18T13:50:00Z"),
    updatedAt: new Date("2025-01-18T13:50:00Z"),
  },
  {
    id: "7",
    slug: "science",
    title: "Science",
    description: null,
    parentId: null,
    createdAt: new Date("2025-01-22T06:15:00Z"),
    updatedAt: new Date("2025-01-25T14:00:00Z"),
  },
  {
    id: "8",
    slug: "technology",
    title: "Technology",
    description: null,
    parentId: null,
    createdAt: new Date("2025-01-27T19:10:00Z"),
    updatedAt: new Date("2025-01-27T19:10:00Z"),
  },
  {
    id: "9",
    slug: "foods",
    title: "Foods",
    description: null,
    parentId: null,
    createdAt: new Date("2025-02-01T12:00:00Z"),
    updatedAt: new Date("2025-02-04T08:20:00Z"),
  },
  {
    id: "10",
    slug: "entertainment",
    title: "Entertainment",
    description: null,
    parentId: null,
    createdAt: new Date("2025-02-06T16:45:00Z"),
    updatedAt: new Date("2025-02-06T16:45:00Z"),
  },
  {
    id: "11",
    slug: "travel",
    title: "Travel",
    description: null,
    parentId: null,
    createdAt: new Date("2025-02-10T09:30:00Z"),
    updatedAt: new Date("2025-02-14T18:00:00Z"),
  },
  {
    id: "12",
    slug: "lifestyle",
    title: "Lifestyle",
    description: null,
    parentId: null,
    createdAt: new Date("2025-02-15T07:40:00Z"),
    updatedAt: new Date("2025-02-15T07:40:00Z"),
  },
];
