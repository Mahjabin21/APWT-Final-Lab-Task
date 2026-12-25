import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "Lab 01: components and routing with mock product data.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Navbar reads the URL; on dynamic routes that needs a Suspense boundary. */}
        <Suspense>
          <Navbar />
        </Suspense>
        <main style={{ maxWidth: "72rem", margin: "0 auto", padding: "var(--space-lg)" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
