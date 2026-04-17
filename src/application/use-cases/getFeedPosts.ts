import { IPostRepository } from "../repositories/PostRepository";

export class getPostUseCase {
  constructor(private postRepo: IPostRepository) {}

  async execute() {
    return this.postRepo.getAllPosts();
  }
}
