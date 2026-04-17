import { IJobRepository } from "../repositories/JobRepository";

export class GetJobsUseCase {
  constructor(private repo: IJobRepository) {}
  async execute() {
    const jobs = await this.repo.getAllJobs();
    return jobs;
  }
}
