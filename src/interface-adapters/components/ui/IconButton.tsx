import Link from "next/link";
import type { ReactNode } from "react";

export function IconButton({
  children,
  label,
  link,
}: {
  children: ReactNode;
  label: string;
  link?: string;
}) {
  if (link) {
    return (
      <Link
        href={link}
        className="group flex h-12 w-16 flex-col items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label={label}
      >
        {children}
        <span className="mt-0.5 hidden text-[11px] text-gray-600 sm:block">
          {label}
        </span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      className="group flex h-12 w-16 flex-col items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
      aria-label={label}
    >
      {children}
      <span className="mt-0.5 hidden text-[11px] text-gray-600 sm:block">
        {label}
      </span>
    </button>
  );
}
