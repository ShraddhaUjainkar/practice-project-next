import { ICompanyRepository } from "../repositories/CompanyRepository";

export class GetCompaniesUseCase {
  constructor(private repo: ICompanyRepository) {}

  async execute() {
    const data = await this.repo.getAllCompanies();
    const length = data.length;
    console.log(data);
    return { data, length };
  }
}
