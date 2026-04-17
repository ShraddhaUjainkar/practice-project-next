import { Company } from "@/entities/Company";

export interface ICompanyRepository {
  getAllCompanies(): Promise<Company[]>;
}
