import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/interface-adapters/components/layout/Header";
import { Footer } from "@/interface-adapters/components/layout/Footer";

export const metadata = {
  title: "NextProject",
  description: "LinkedIn-style layout demo with Clean Architecture structure"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 text-gray-900">
        <Header />
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl flex-col px-4 pt-4">
          <main className="flex-1 pb-6">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

