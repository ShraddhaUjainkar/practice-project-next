import { getPostUseCase } from "@/application/use-cases/getFeedPosts";
import { BeeceptorPostRepository } from "../repositories/BeeceptorPostRepository";

export class PostController {
  constructor() {}

  async handleGetPosts() {
    const repository = new BeeceptorPostRepository();
    const usecase = new getPostUseCase(repository);
    return await usecase.execute();
  }
}
