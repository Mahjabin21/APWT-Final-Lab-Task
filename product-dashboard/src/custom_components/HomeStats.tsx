"use client";

import { useEffect, useState } from "react";
import { api, extractData, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "./ErrorAlert";

// The three Home numbers, calculated from the API data (never typed by hand)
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

  if (errors.length > 0) return <ErrorAlert messages={errors} />;
  if (loading) return <p>Loading...</p>;

  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <ul>
      <li>Total products: {totalProducts}</li>
      <li>Active products: {activeProducts}</li>
      <li>Total stock: {totalStock}</li>
    </ul>
  );
}
