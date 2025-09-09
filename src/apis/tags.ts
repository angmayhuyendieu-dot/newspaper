import type {
  Paginated,
  PaginatedRequest,
  SortOption,
} from "../types/paginated";
import type { Tag } from "../types/tag.type";

export const tags: Array<Tag> = [
  {
    id: "1",
    slug: "politics",
    name: "Politics",
    description: null,
    createdAt: new Date("2025-01-02T09:15:00Z"),
    updatedAt: new Date("2025-01-02T09:15:00Z"),
  },
  {
    id: "2",
    slug: "business",
    name: "Business",
    description: null,
    createdAt: new Date("2025-01-05T14:42:00Z"),
    updatedAt: new Date("2025-01-05T14:42:00Z"),
  },
  {
    id: "3",
    slug: "corporate",
    name: "Corporate",
    description: null,
    createdAt: new Date("2025-01-08T10:00:00Z"),
    updatedAt: new Date("2025-01-08T10:00:00Z"),
  },
  {
    id: "4",
    slug: "sports",
    name: "Sports",
    description: null,
    createdAt: new Date("2025-01-11T18:20:00Z"),
    updatedAt: new Date("2025-01-11T18:20:00Z"),
  },
  {
    id: "5",
    slug: "health",
    name: "Health",
    description: null,
    createdAt: new Date("2025-01-15T08:30:00Z"),
    updatedAt: new Date("2025-01-15T08:30:00Z"),
  },
  {
    id: "6",
    slug: "education",
    name: "Education",
    description: null,
    createdAt: new Date("2025-01-19T12:45:00Z"),
    updatedAt: new Date("2025-01-19T12:45:00Z"),
  },
  {
    id: "7",
    slug: "science",
    name: "Science",
    description: null,
    createdAt: new Date("2025-01-22T07:00:00Z"),
    updatedAt: new Date("2025-01-22T07:00:00Z"),
  },
  {
    id: "8",
    slug: "technology",
    name: "Technology",
    description: null,
    createdAt: new Date("2025-01-27T16:10:00Z"),
    updatedAt: new Date("2025-01-27T16:10:00Z"),
  },
  {
    id: "9",
    slug: "foods",
    name: "Foods",
    description: null,
    createdAt: new Date("2025-02-01T11:05:00Z"),
    updatedAt: new Date("2025-02-01T11:05:00Z"),
  },
  {
    id: "10",
    slug: "entertainment",
    name: "Entertainment",
    description: null,
    createdAt: new Date("2025-02-05T20:30:00Z"),
    updatedAt: new Date("2025-02-05T20:30:00Z"),
  },
  {
    id: "11",
    slug: "travel",
    name: "Travel",
    description: null,
    createdAt: new Date("2025-02-09T06:25:00Z"),
    updatedAt: new Date("2025-02-09T06:25:00Z"),
  },
  {
    id: "12",
    slug: "lifestyle",
    name: "Lifestyle",
    description: null,
    createdAt: new Date("2025-02-13T15:40:00Z"),
    updatedAt: new Date("2025-02-13T15:40:00Z"),
  },
];

export type GetTagFilter = Partial<
  Omit<Tag, "createdAt" | "updatedAt"> & {
    pagination?: PaginatedRequest | null;
    sort?: SortOption<Tag>;
  }
>;

export async function getTags(filter?: GetTagFilter): Promise<Paginated<Tag>> {
  const page = filter?.pagination?.page || 1;
  const pageSize = filter?.pagination
    ? Math.min(filter.pagination.pageSize, tags.length)
    : tags.length;
  return {
    items: tags.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize),
    page,
    pageSize,
    totalCount: tags.length,
  };
}
