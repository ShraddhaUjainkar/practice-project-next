import { IconButton } from "@/interface-adapters/components/ui/IconButton";

function Icon({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  return (
    <span
      aria-label={title}
      className="inline-flex h-6 w-6 items-center justify-center text-gray-700"
    >
      {children}
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-blue-700" aria-hidden />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold leading-none">NextProject</p>
            <p className="text-xs text-gray-600 leading-none">LinkedIn UI</p>
          </div>
        </div>

        <div className="flex flex-1 items-center">
          <div className="relative w-full max-w-md">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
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
              placeholder="Search"
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <nav className="flex items-center gap-1">
          <IconButton label="Home">
            <Icon title="Home">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path d="M3 11l9-8 9 8" />
                <path d="M9 22V12h6v10" />
              </svg>
            </Icon>
          </IconButton>
          <IconButton label="Companies" link="/companies">
            <Icon title="Companies">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </Icon>
          </IconButton>
          <IconButton label="Jobs" link="/Jobs">
            <Icon title="Jobs">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M6 22a6 6 0 0 1 12 0" />
              </svg>
            </Icon>
          </IconButton>
        </nav>
      </div>
    </header>
  );
}
