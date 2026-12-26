"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, extractData, getErrorMessages, sortNewestFirst } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "./ErrorAlert";
import ProductCard from "./ProductCard";
import { SkeletonGrid } from "./SkeletonCard";

type CategoryProductsProps = {
  category: string;
};

export default function CategoryProducts({ category }: CategoryProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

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
    <div className="space-y-6">
      <Link
        href="/products"
        className="text-sm text-brand hover:underline dark:text-blue-400"
      >
        ← Back to products
      </Link>
      <h1 className="text-3xl font-bold">Category: {category}</h1>

      <ErrorAlert messages={errors} />

      {loading ? (
        <SkeletonGrid />
      ) : products.length === 0 && errors.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">
          No products in this category.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
