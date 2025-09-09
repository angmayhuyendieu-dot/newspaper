import type { Asset } from "./asset.type";
import type { ArticleBlock } from "./block.type";
import type { Category } from "./category.type";
import type { Comment } from "./comments.type";

export interface Article {
  id: string;
  slug: string;
  locale?: string | null; // e.g., 'en', 'fr', 'es'
  title: string;
  excerpt?: string | null;
  status: "draft" | "review" | "scheduled" | "published" | "archived";
  access: "public" | "registered" | "subscriber";
  coverImageId?: string | null; // reference to an Image
  creatorId: string; // reference to the Profile of the article author
  updatorId?: string | null; // reference to the Profile of the last updater
  publishedAt?: Date | null; // should be set when status is 'published'
  scheduledFor?: Date | null; // should be set when status is 'scheduled'
  seoTitle?: string | null;
  seoDescription?: string | null;
  createdAt: Date;
  updatedAt: Date; // should be the same as createdAt on creation
  coverImage?: Asset | null; // should always be populated
  tags?: string[] | null; // only not null if explicitly requested
  categories?: Category[] | null; // should contains only primary category when call as list API, and full categories when call as detail API
  blocks?: ArticleBlock[] | null; // only not null if explicitly requested
  comments?: Comment[] | null; // only not null if explicitly requested
}
