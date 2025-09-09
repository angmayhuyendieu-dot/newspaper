export interface Asset {
  id: string;
  bucket: string;
  path: string;
  mimeType: string;
  width?: number | null;
  height?: number | null;
  duration_seconds?: number | null;
  alt_text?: string | null;
  title?: string | null;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date; // should be the same as createdAt on creation
}
