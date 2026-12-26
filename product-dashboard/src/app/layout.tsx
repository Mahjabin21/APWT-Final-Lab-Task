import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description:
    "Manage products with Next.js, Axios, Tailwind CSS and a NestJS API.",
};

const restoreTheme = `
try {
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
} catch (e) {}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body className="min-h-screen">
        <Suspense
          fallback={
            <div className="h-15 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900" />
          }
        >
          <Navbar />
        </Suspense>
        <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
