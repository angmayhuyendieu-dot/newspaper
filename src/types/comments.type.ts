export interface Comment {
  id: string;
  articleId: string; // reference to the Article
  parentId?: string | null; // reference to another Comment for nested comments
  authorId: string; // reference to the Profile of the comment author
  body: string; // content
  status: "visible" | "hidden" | "spam" | "deleted";
  createdAt: Date;
  updatedAt: Date; // should be the same as createdAt on creation
}
