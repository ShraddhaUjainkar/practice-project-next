import { Post } from "@/entities/Post";

export interface IPostRepository {
  getAllPosts(): Promise<Post[]>;
}
