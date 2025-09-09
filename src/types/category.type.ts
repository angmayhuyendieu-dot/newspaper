export interface Category {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  parentId?: string | null; // reference to another Category
  createdAt: Date;
  updatedAt: Date; // should be the same as createdAt on creation
}
