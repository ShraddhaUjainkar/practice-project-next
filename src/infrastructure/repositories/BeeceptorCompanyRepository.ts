export class BeeceptorCompanyRepository {
  private url = `${process.env.NEXT_PUBLIC_API_URL}/companies`;

  async getAllCompanies() {
    const res = await fetch(this.url);
    if (!res.ok) {
      throw new Error("Failed to fetch companies");
    }
    const data = await res.json();
    return data;
  }
}
