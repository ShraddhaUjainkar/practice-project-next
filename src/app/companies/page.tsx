import Image from "next/image";
import { Card } from "@/interface-adapters/components/ui/Card";
import { CompanyController } from "@/infrastructure/controllers/CompanyController";
import { Company } from "@/entities/Company";

const trendingCompanies = [
  { name: "OpenAI", category: "AI & Research", growth: "+12%" },
  { name: "Stripe", category: "Fintech", growth: "+8%" },
  { name: "Notion", category: "Productivity", growth: "+15%" },
  { name: "Figma", category: "Design Tools", growth: "+6%" },
];

function formatMarketCap(value: number): string {
  if (value >= 1_000_000_000_000)
    return `$${(value / 1_000_000_000_000).toFixed(1)}T`;
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  return `$${value.toLocaleString()}`;
}

function formatEmployeeCount(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(0)}K+`;
  return `${count}`;
}

function CompanyLogo({ company }: { company: Company }) {
  if (company.logo) {
    return (
      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl overflow-hidden bg-gray-100 shadow-sm">
        <Image
          src={company.logo}
          alt={company.name}
          width={56}
          height={56}
          className="h-full w-full object-contain"
          onError={undefined}
        />
      </div>
    );
  }

  return (
    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white text-xl font-bold shadow-sm">
      {company.name.charAt(0).toUpperCase()}
    </div>
  );
}

export default async function CompaniesPage() {
  const controller = new CompanyController();
  const data = await controller.handleGetCompanies();
  const companies = data.data;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left Sidebar */}
      <aside className="lg:col-span-3">
        <div className="space-y-4">
          <Card>
            <p className="text-sm font-semibold text-gray-900">
              Browse by Industry
            </p>
            <ul className="mt-3 space-y-1">
              {[
                "Technology",
                "Finance",
                "Healthcare",
                "Education",
                "Retail",
                "Manufacturing",
              ].map((industry) => (
                <li key={industry}>
                  <button
                    type="button"
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    {industry}
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <p className="text-sm font-semibold text-gray-900">Company Size</p>
            <ul className="mt-3 space-y-1">
              {[
                "1–10 employees",
                "11–50 employees",
                "51–200 employees",
                "201–500 employees",
                "500+ employees",
              ].map((size) => (
                <li key={size} className="flex items-center gap-2 px-1 py-1.5">
                  <input
                    type="checkbox"
                    id={size}
                    className="h-4 w-4 rounded border-gray-300 accent-blue-700 cursor-pointer"
                  />
                  <label
                    htmlFor={size}
                    className="text-sm text-gray-700 cursor-pointer select-none"
                  >
                    {size}
                  </label>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </aside>

      {/* Main Content */}
      <section className="lg:col-span-6">
        <div className="space-y-4">
          {/* Search Bar */}
          <Card>
            <p className="text-sm font-semibold text-gray-900">
              Find Companies
            </p>
            <div className="mt-3 relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <path d="M21 21l-4.35-4.35" />
                  <circle cx="11" cy="11" r="7" />
                </svg>
              </span>
              <input
                placeholder="Search by company name or keyword…"
                className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>
          </Card>

          {/* Company Cards */}
          {companies.map((company) => (
            <Card key={company.id}>
              <div className="flex items-start gap-4">
                {/* Logo */}
                <CompanyLogo company={company} />

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-gray-900 hover:text-blue-700 cursor-pointer transition-colors">
                        {company.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {company.industry}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatEmployeeCount(company.employeeCount)} employees
                      </p>
                    </div>
                    <button
                      type="button"
                      className="flex-shrink-0 rounded-full border border-gray-400 px-4 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      + Follow
                    </button>
                  </div>

                  {/* Extra metadata */}
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                    <span>
                      <span className="font-medium text-gray-700">
                        Market Cap:
                      </span>{" "}
                      {formatMarketCap(company.marketCap)}
                    </span>
                    <span>
                      <span className="font-medium text-gray-700">CEO:</span>{" "}
                      {company.ceoName}
                    </span>
                    <span>
                      <span className="font-medium text-gray-700">Domain:</span>{" "}
                      <a
                        href={`https://${company.domain}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        {company.domain}
                      </a>
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-gray-400">
                    {company.address}, {company.zip}, {company.country}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Right Sidebar */}
      <aside className="lg:col-span-3">
        <div className="space-y-4">
          <Card>
            <p className="text-sm font-semibold text-gray-900">
              Trending Companies
            </p>
            <ul className="mt-3 space-y-3">
              {trendingCompanies.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {c.name}
                    </p>
                    <p className="text-xs text-gray-500">{c.category}</p>
                  </div>
                  <span className="text-xs font-semibold text-green-600">
                    {c.growth}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <p className="text-sm font-semibold text-gray-900">
              Companies You May Know
            </p>
            <ul className="mt-3 space-y-3">
              {[
                {
                  name: "Vercel",
                  industry: "Cloud Infrastructure",
                  logo: "V",
                  color: "bg-gray-900",
                },
                {
                  name: "Shopify",
                  industry: "E-commerce Platform",
                  logo: "S",
                  color: "bg-green-700",
                },
                {
                  name: "Slack",
                  industry: "Workplace Communication",
                  logo: "S",
                  color: "bg-purple-600",
                },
              ].map((c) => (
                <li key={c.name} className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${c.color} text-white text-sm font-bold`}
                  >
                    {c.logo}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {c.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {c.industry}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="flex-shrink-0 rounded-full border border-gray-400 px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Follow
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </aside>
    </div>
  );
}
