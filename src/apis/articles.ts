import type { Article } from "../types/article.type";
import type {
  Paginated,
  PaginatedRequest,
  SortOption,
} from "../types/paginated";
import { categories } from "./categories";

export type GetArticleFilter = Partial<
  Omit<
    Article,
    | "content"
    | "createdAt"
    | "updatedAt"
    | "categories"
    | "tags"
    | "blocks"
    | "comments"
  > & {
    categoryId: string;
    tagId: string;
    pagination?: PaginatedRequest | null;
    sort?: SortOption<Article>;
  }
>;

export async function getArticles(
  filter?: GetArticleFilter,
): Promise<Paginated<Article>> {
  const page = filter?.pagination?.page || 1;
  const pageSize = filter?.pagination
    ? Math.min(filter.pagination.pageSize, articles.length)
    : articles.length;

  return {
    items: articles.slice(
      (page - 1) * pageSize,
      (page - 1) * pageSize + pageSize,
    ),
    page,
    pageSize,
    totalCount: articles.length,
  };
}

export async function getArtileById(
  _id: string,
  _filter?: Omit<GetArticleFilter, "id">,
): Promise<Article | null> {
  const article = articles.find((a) => a.id === _id);
  return article || null;
}

export const articles: Article[] = [
  {
    id: "article-1",
    slug: "politics-in-2025",
    locale: "en",
    title: "The Shifting Landscape of Global Politics in 2025",
    excerpt:
      "How world leaders are navigating new challenges in diplomacy and trade.",
    status: "published",
    access: "public",
    coverImageId: "asset-1",
    creatorId: "author-1",
    updatorId: "editor-2",
    publishedAt: new Date("2025-08-20T10:00:00Z"),
    scheduledFor: null,
    seoTitle: "Global Politics 2025",
    seoDescription: "An overview of global political changes in 2025.",
    createdAt: new Date("2025-08-10T09:00:00Z"),
    updatedAt: new Date("2025-08-15T12:00:00Z"),
    coverImage: {
      id: "asset-1",
      bucket: "news-assets",
      path: "images/politics-2025.jpg",
      mimeType: "image/jpeg",
      width: 800,
      height: 400,
      duration_seconds: null,
      alt_text: "Parliament building",
      title: "Global Politics",
      description: "A parliament building representing politics",
      createdAt: new Date("2025-08-10T09:00:00Z"),
      updatedAt: new Date("2025-08-15T12:00:00Z"),
    },
    categories: [categories[2]],
  },
  {
    id: "article-2",
    slug: "tech-ai-breakthroughs",
    locale: "en",
    title: "AI Breakthroughs Reshaping Technology",
    excerpt:
      "A look into the latest advancements in artificial intelligence and their impact.",
    status: "published",
    access: "subscriber",
    coverImageId: "asset-2",
    creatorId: "author-2",
    updatorId: null,
    publishedAt: new Date("2025-08-25T14:00:00Z"),
    scheduledFor: null,
    seoTitle: "AI Technology 2025",
    seoDescription: "Exploring artificial intelligence innovations of 2025.",
    createdAt: new Date("2025-08-15T10:30:00Z"),
    updatedAt: new Date("2025-08-16T11:45:00Z"),
    coverImage: {
      id: "asset-2",
      bucket: "news-assets",
      path: "images/ai-breakthroughs.png",
      mimeType: "image/png",
      width: 1024,
      height: 512,
      duration_seconds: null,
      alt_text: "Abstract AI visualization",
      title: "AI Visualization",
      description: "A digital representation of AI concepts",
      createdAt: new Date("2025-08-15T10:30:00Z"),
      updatedAt: new Date("2025-08-16T11:45:00Z"),
    },
    categories: [categories[3]],
  },
  {
    id: "article-3",
    slug: "sports-olympics-2025",
    locale: "en",
    title: "Countdown to the 2025 World Olympics",
    excerpt: "What to expect from the biggest sporting event of the year.",
    status: "scheduled",
    access: "registered",
    coverImageId: "asset-3",
    creatorId: "author-3",
    updatorId: "editor-1",
    publishedAt: null,
    scheduledFor: new Date("2025-09-15T08:00:00Z"),
    seoTitle: "World Olympics 2025 Preview",
    seoDescription: "A preview of upcoming sports events in the 2025 Olympics.",
    createdAt: new Date("2025-08-18T14:00:00Z"),
    updatedAt: new Date("2025-08-18T14:00:00Z"),
    coverImage: {
      id: "asset-3",
      bucket: "news-assets",
      path: "images/olympics-2025.jpg",
      mimeType: "image/jpeg",
      width: 1200,
      height: 600,
      duration_seconds: null,
      alt_text: "Stadium filled with crowd",
      title: "Olympics Stadium",
      description: "A crowded stadium during the Olympics",
      createdAt: new Date("2025-08-18T14:00:00Z"),
      updatedAt: new Date("2025-08-18T14:00:00Z"),
    },
    categories: [categories[1]],
  },
  {
    id: "article-4",
    slug: "health-nutrition-trends",
    locale: "en",
    title: "Top Nutrition Trends for a Healthier 2025",
    excerpt:
      "From plant-based diets to personalized supplements, here’s what’s in.",
    status: "published",
    access: "public",
    coverImageId: "asset-4",
    creatorId: "author-4",
    updatorId: null,
    publishedAt: new Date("2025-08-22T07:30:00Z"),
    scheduledFor: null,
    seoTitle: "Nutrition Trends 2025",
    seoDescription: "Health and nutrition innovations shaping diets in 2025.",
    createdAt: new Date("2025-08-12T09:30:00Z"),
    updatedAt: new Date("2025-08-19T11:00:00Z"),
    coverImage: {
      id: "asset-4",
      bucket: "news-assets",
      path: "images/nutrition-trends-2025.jpg",
      mimeType: "image/jpeg",
      width: 900,
      height: 500,
      duration_seconds: null,
      alt_text: "Healthy foods",
      title: "Nutrition 2025",
      description: "Fresh fruits and vegetables representing healthy diets",
      createdAt: new Date("2025-08-12T09:30:00Z"),
      updatedAt: new Date("2025-08-19T11:00:00Z"),
    },
    categories: [categories[4]],
  },
  {
    id: "article-5",
    slug: "education-future-learning",
    locale: "en",
    title: "The Future of Learning: Education in the Digital Age",
    excerpt:
      "How AI tutors and immersive classrooms are transforming education.",
    status: "review",
    access: "subscriber",
    coverImageId: "asset-5",
    creatorId: "author-5",
    updatorId: "editor-3",
    publishedAt: null,
    scheduledFor: null,
    seoTitle: "Future of Learning 2025",
    seoDescription: "Education trends that will shape the next generation.",
    createdAt: new Date("2025-08-05T08:00:00Z"),
    updatedAt: new Date("2025-08-17T13:00:00Z"),
    coverImage: {
      id: "asset-5",
      bucket: "news-assets",
      path: "images/future-learning-2025.jpg",
      mimeType: "image/jpeg",
      width: 1000,
      height: 550,
      duration_seconds: null,
      alt_text: "Student with VR headset",
      title: "Future Education",
      description: "Student learning through VR and digital tools",
      createdAt: new Date("2025-08-05T08:00:00Z"),
      updatedAt: new Date("2025-08-17T13:00:00Z"),
    },
    categories: [categories[5]],
  },
  {
    id: "article-6",
    slug: "lifestyle-sustainable-living",
    locale: "en",
    title: "Sustainable Living: Lifestyle Changes for 2025",
    excerpt:
      "Eco-friendly homes, green energy, and zero-waste practices are on the rise.",
    status: "draft",
    access: "registered",
    coverImageId: "asset-6",
    creatorId: "author-6",
    updatorId: null,
    publishedAt: null,
    scheduledFor: null,
    seoTitle: "Sustainable Living 2025",
    seoDescription: "Lifestyle choices that promote sustainability.",
    createdAt: new Date("2025-08-01T12:15:00Z"),
    updatedAt: new Date("2025-08-01T12:15:00Z"),
    coverImage: {
      id: "asset-6",
      bucket: "news-assets",
      path: "images/sustainable-living-2025.jpg",
      mimeType: "image/jpeg",
      width: 1100,
      height: 600,
      duration_seconds: null,
      alt_text: "Eco house",
      title: "Sustainable Lifestyle",
      description: "An eco-friendly house with solar panels",
      createdAt: new Date("2025-08-01T12:15:00Z"),
      updatedAt: new Date("2025-08-01T12:15:00Z"),
    },
    categories: [categories[11]],
  },
];
