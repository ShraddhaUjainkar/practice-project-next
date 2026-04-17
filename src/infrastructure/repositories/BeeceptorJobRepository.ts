import { IJobRepository } from "@/application/repositories/JobRepository";
import { Job } from "@/entities/Job";

export class BeeceptorJobRepository implements IJobRepository {
  private url = `${process.env.NEXT_PUBLIC_API_URL}/roles`;
  async getAllJobs(): Promise<Job[]> {
    const response = await fetch(this.url);
    const data = await response.json();
    return data;
  }
}
