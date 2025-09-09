import type { Asset } from "./asset.type";

export interface ArticleBlock {
  id: string;
  articleId: string;
  sortOrder: number;
  content?: string | null; // markdown content
  mediaType: "text" | "image" | "video" | "audio" | "quote";
  assetId?: string | null; // reference to an Asset if mediaType is not text
  createdAt: Date;
  updatedAt: Date; // should be the same as createdAt on creation
  asset?: Asset | null; // always included
}
