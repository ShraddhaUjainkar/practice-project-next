import { GetCompaniesUseCase } from "@/application/use-cases/getCompanies";
import { BeeceptorCompanyRepository } from "../repositories/BeeceptorCompanyRepository";

export class CompanyController {
  async handleGetCompanies() {
    const companyRepo = new BeeceptorCompanyRepository();
    const usecase = new GetCompaniesUseCase(companyRepo);
    return await usecase.execute();
  }
}
