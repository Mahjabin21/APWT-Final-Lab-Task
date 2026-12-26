"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, extractData, getErrorMessages, sortNewestFirst } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "./ErrorAlert";
import ProductCard from "./ProductCard";

type CategoryProductsProps = {
  category: string; // already decoded, e.g. "Home Office"
};

export default function CategoryProducts({ category }: CategoryProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  // GET /products/category/:cat — encode again so spaces are safe in the URL
  useEffect(() => {
    async function loadCategory() {
      try {
        const response = await api.get(
          `/products/category/${encodeURIComponent(category)}`,
        );
        setProducts(sortNewestFirst(extractData<Product[]>(response.data)));
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadCategory();
  }, [category]);

  return (
    <div style={{ display: "grid", gap: "var(--space-lg)" }}>
      <Link href="/products" style={{ color: "var(--color-primary)" }}>
        ← Back to products
      </Link>
      <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>
        Category: {category}
      </h1>

      <ErrorAlert messages={errors} />

      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 && errors.length === 0 ? (
        <p>No products in this category.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "var(--space-lg)",
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
