import { Post } from "@/entities/Post";
import { IPostRepository } from "@/application/repositories/PostRepository";

export class BeeceptorPostRepository implements IPostRepository {
  private url = `${process.env.NEXT_PUBLIC_API_URL}/posts`;
  private userUrl = `${process.env.NEXT_PUBLIC_API_URL}/users`;

  async getAllPosts(): Promise<Post[]> {
    // 1. Fetch both lists in parallel
    const [postsRes, usersRes] = await Promise.all([
      fetch(this.url),
      fetch(this.userUrl),
    ]);

    if (!postsRes.ok || !usersRes.ok) {
      throw new Error("Failed to fetch feed data");
    }

    const posts = await postsRes.json();
    const users = await usersRes.json();

    // 2. Map posts to their respective users from the users array
    return posts.map((post: any) => {
      // Find the user that matches this post's userId
      const postUser = users.find((u: any) => u.id === post.userId);

      return {
        id: post.id,
        title: post.title,
        body: post.body,
        userId: post.userId,
        link: post.link,
        comment_count: post.comment_count,
        // If user not found, provide a fallback object
        user: postUser || {
          name: "Unknown User",
          photo: "/default-avatar.png",
        },
      };
    });
  }
}
