"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { api, extractData, getErrorMessages, sortNewestFirst } from "@/lib/api";
import type { Product } from "@/types/product";
import Button, { buttonStyles } from "@/custom_components/Button";
import ErrorAlert from "@/custom_components/ErrorAlert";
import ProductCard from "@/custom_components/ProductCard";
import { SkeletonGrid } from "@/custom_components/SkeletonCard";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get("/products");
        const list = sortNewestFirst(extractData<Product[]>(response.data));
        setProducts(list);
        setCategories([...new Set(list.map((p) => p.category))].sort());
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setErrors([]);
    try {
      const text = keyword.trim();
      const response =
        text === ""
          ? await api.get("/products")
          : await api.get("/products/search", { params: { keyword: text } });
      setProducts(sortNewestFirst(extractData<Product[]>(response.data)));
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(id: number) {
    setErrors([]);
    try {
      const response = await api.patch(`/products/${id}/toggle`);
      const updated = extractData<Product>(response.data);
      setProducts(products.map((p) => (p.id === id ? updated : p)));
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`))
      return;
    setErrors([]);
    try {
      await api.delete(`/products/${product.id}`);
      setProducts(products.filter((p) => p.id !== product.id));
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link href="/products/new" className={buttonStyles("primary")}>
          + Add Product
        </Link>
      </div>

      <form onSubmit={handleSearch} className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="search" className="sr-only">
          Search products
        </label>
        <input
          id="search"
          type="text"
          placeholder="Search by name..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40 dark:border-gray-600 dark:bg-gray-800"
        />
        <Button type="submit" disabled={loading}>
          Search
        </Button>
      </form>

      {categories.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-gray-500 dark:text-gray-400">Categories:</span>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              className="rounded-full border border-gray-300 px-3 py-1 hover:border-brand hover:text-brand dark:border-gray-600 dark:hover:border-blue-400 dark:hover:text-blue-400"
            >
              {category}
            </Link>
          ))}
        </div>
      )}

      <ErrorAlert messages={errors} />

      {loading ? (
        <SkeletonGrid />
      ) : products.length === 0 && errors.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">No products yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product}>
              <Button
                variant="secondary"
                onClick={() => handleToggle(product.id)}
              >
                Toggle Active
              </Button>
              <Button variant="danger" onClick={() => handleDelete(product)}>
                Delete
              </Button>
            </ProductCard>
          ))}
        </div>
      )}
    </div>
  );
}
