"use client";

import { useEffect, useState } from "react";
import { api, extractData, getErrorMessages, sortNewestFirst } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "@/custom_components/ErrorAlert";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [receivedAt, setReceivedAt] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get("/products");
        setProducts(sortNewestFirst(extractData<Product[]>(response.data)));
        setReceivedAt(new Date().toLocaleTimeString("en-GB"));
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">CSR — Client-Side Rendering</h1>

      {receivedAt && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100">
          <span className="font-semibold">Browser</span> — received the data at{" "}
          {receivedAt}
        </div>
      )}

      <ErrorAlert messages={errors} />

      {loading ? (
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
      ) : (
        <ul className="list-inside list-disc space-y-1">
          {products.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
