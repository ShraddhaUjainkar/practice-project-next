import { JobController } from "@/infrastructure/controllers/JobController";
import { Card } from "@/interface-adapters/components/ui/Card";

const savedJobs = [
  { title: "iOS Developer", company: "Apple", deadline: "Closes in 3 days" },
  { title: "Data Scientist", company: "Amazon", deadline: "Closes in 1 week" },
  { title: "UX Researcher", company: "Meta", deadline: "Closes in 5 days" },
];

const jobAlerts = [
  { label: "Frontend Engineer", location: "Remote" },
  { label: "Full Stack Developer", location: "India" },
  { label: "React Developer", location: "Anywhere" },
];

export default async function JobsPage() {
  const controller = new JobController();
  const jobs = await controller.handleGetJobs();
  console.log("Type of jobs:", typeof jobs);
  console.log("Is it an array?:", Array.isArray(jobs));
  console.log("Jobs content:", jobs);
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left Sidebar */}
      <aside className="lg:col-span-3">
        <div className="space-y-4">
          {/* Filters */}
          <Card>
            <p className="text-sm font-semibold text-gray-900">Filter Jobs</p>

            <div className="mt-3 space-y-3">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Job Type
                </p>
                <ul className="space-y-1">
                  {["Full-time", "Part-time", "Contract", "Internship"].map(
                    (type) => (
                      <li
                        key={type}
                        className="flex items-center gap-2 px-1 py-1"
                      >
                        <input
                          type="checkbox"
                          id={`type-${type}`}
                          className="h-4 w-4 rounded border-gray-300 accent-blue-700 cursor-pointer"
                        />
                        <label
                          htmlFor={`type-${type}`}
                          className="text-sm text-gray-700 cursor-pointer select-none"
                        >
                          {type}
                        </label>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Location
                </p>
                <ul className="space-y-1">
                  {["On-site", "Hybrid", "Remote"].map((mode) => (
                    <li
                      key={mode}
                      className="flex items-center gap-2 px-1 py-1"
                    >
                      <input
                        type="checkbox"
                        id={`mode-${mode}`}
                        className="h-4 w-4 rounded border-gray-300 accent-blue-700 cursor-pointer"
                      />
                      <label
                        htmlFor={`mode-${mode}`}
                        className="text-sm text-gray-700 cursor-pointer select-none"
                      >
                        {mode}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                  Experience Level
                </p>
                <ul className="space-y-1">
                  {[
                    "Entry Level",
                    "Mid-level",
                    "Senior",
                    "Staff / Principal",
                  ].map((level) => (
                    <li
                      key={level}
                      className="flex items-center gap-2 px-1 py-1"
                    >
                      <input
                        type="checkbox"
                        id={`level-${level}`}
                        className="h-4 w-4 rounded border-gray-300 accent-blue-700 cursor-pointer"
                      />
                      <label
                        htmlFor={`level-${level}`}
                        className="text-sm text-gray-700 cursor-pointer select-none"
                      >
                        {level}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          {/* Job Alerts */}
          <Card>
            <p className="text-sm font-semibold text-gray-900">Job Alerts</p>
            <ul className="mt-3 space-y-2">
              {jobAlerts.map((alert) => (
                <li
                  key={alert.label}
                  className="flex items-start justify-between gap-2 rounded-lg bg-blue-50 px-3 py-2"
                >
                  <div>
                    <p className="text-sm font-medium text-blue-800">
                      {alert.label}
                    </p>
                    <p className="text-xs text-blue-500">{alert.location}</p>
                  </div>
                  <span className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full bg-blue-500" />
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-3 w-full rounded-full border border-blue-700 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
            >
              + Create Alert
            </button>
          </Card>
        </div>
      </aside>

      {/* Main Feed */}
      <section className="lg:col-span-6">
        <div className="space-y-4">
          {/* Search */}
          <Card>
            <p className="text-sm font-semibold text-gray-900">
              Find Your Next Role
            </p>
            <div className="mt-3 flex gap-2">
              <div className="relative flex-1">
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
                  placeholder="Job title, skill, or company…"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </div>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </span>
                <input
                  placeholder="Location"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </div>
            </div>
          </Card>

          {/* Job Listing Count */}
          <p className="px-1 text-sm text-gray-500">
            {/* <span className="font-semibold text-gray-900">{length}</span> jobs */}
            match your profile
          </p>

          {/* Job Cards */}
          {jobs.map((job) => (
            <Card key={job.id}>
              <div className="flex items-start gap-4">
                {/* Company Logo */}
                <div
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center  rounded-full w-10 h-10 bg-gray-200`}
                ></div>

                {/* Job Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-gray-900 hover:text-blue-700 cursor-pointer transition-colors">
                        {job.name}
                      </p>
                      <p className="text-sm text-gray-600">{job.description}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{job.name}</p>
                    </div>
                    {/* Easy Apply badge */}
                    {job && (
                      <span className="flex-shrink-0 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-700 ring-1 ring-green-200">
                        Easy Apply
                      </span>
                    )}
                  </div>

                  {/* Tags */}
                  {/* <div className="mt-2 flex flex-wrap gap-1.5">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div> */}

                  {/* Footer row */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">
                        {job.id} applicants
                      </span>
                      <button
                        type="button"
                        className="rounded-full border border-blue-700 px-4 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Right Sidebar */}
      <aside className="lg:col-span-3">
        <div className="space-y-4">
          {/* Profile strength */}
          <Card>
            <p className="text-sm font-semibold text-gray-900">
              Profile Strength
            </p>
            <p className="mt-1 text-xs text-gray-500">
              A complete profile gets 3× more recruiter views
            </p>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>Intermediate</span>
                <span className="font-semibold text-blue-700">72%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-100">
                <div
                  className="h-2 rounded-full bg-blue-600"
                  style={{ width: "72%" }}
                />
              </div>
            </div>
            <button
              type="button"
              className="mt-3 w-full rounded-full bg-blue-700 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 transition-colors"
            >
              Complete Profile
            </button>
          </Card>

          {/* Saved Jobs */}
          <Card>
            <p className="text-sm font-semibold text-gray-900">Saved Jobs</p>
            <ul className="mt-3 space-y-3">
              {savedJobs.map((job) => (
                <li
                  key={job.title}
                  className="flex items-start justify-between gap-2 rounded-lg bg-gray-50 px-3 py-2"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {job.title}
                    </p>
                    <p className="text-xs text-gray-500">{job.company}</p>
                  </div>
                  <span className="text-xs text-orange-500 font-medium flex-shrink-0 mt-0.5">
                    {job.deadline}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Recent Searches */}
          <Card>
            <p className="text-sm font-semibold text-gray-900">
              Recent Searches
            </p>
            <ul className="mt-3 space-y-1">
              {[
                "React Developer · Remote",
                "Next.js Engineer · Bangalore",
                "Frontend Lead · Hybrid",
              ].map((search) => (
                <li key={search}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-3.5 w-3.5 flex-shrink-0 text-gray-400"
                    >
                      <path d="M21 21l-4.35-4.35" />
                      <circle cx="11" cy="11" r="7" />
                    </svg>
                    {search}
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
