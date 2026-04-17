import { User } from "./User";

export type PostId = string;

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
  link: string;
  comment_count: number;
  user: User;
}
