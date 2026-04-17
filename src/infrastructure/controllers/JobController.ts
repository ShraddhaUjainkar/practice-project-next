import { GetJobsUseCase } from "@/application/use-cases/getJobs";
import { BeeceptorJobRepository } from "../repositories/BeeceptorJobRepository";

export class JobController {
  async handleGetJobs() {
    const jobRepo = new BeeceptorJobRepository();
    const usecase = new GetJobsUseCase(jobRepo);
    return await usecase.execute();
  }
}
