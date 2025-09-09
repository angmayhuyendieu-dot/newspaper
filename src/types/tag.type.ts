export interface Tag {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date; // should be the same as createdAt on creation
}
