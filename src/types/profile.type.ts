export interface Profile {
  id: string;
  displayName: string;
  avatarUrl?: string | null;
  bio?: string | null;
  createdAt: Date;
  updatedAt: Date; // should be the same as createdAt on creation
}
