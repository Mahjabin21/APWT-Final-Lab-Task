"use client";

import { useEffect, useState } from "react";
import { api, extractData, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "./ErrorAlert";

export default function HomeStats() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get("/products");
        setProducts(extractData<Product[]>(response.data));
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  const stats = [
    { label: "Total products", value: totalProducts },
    { label: "Active products", value: activeProducts },
    { label: "Total stock", value: totalStock },
  ];

  if (errors.length > 0) return <ErrorAlert messages={errors} />;

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {stat.label}
          </p>
          {loading ? (
            <div className="mt-2 h-9 w-16 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          ) : (
            <p className="mt-1 text-3xl font-bold text-brand dark:text-blue-400">
              {stat.value}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}
