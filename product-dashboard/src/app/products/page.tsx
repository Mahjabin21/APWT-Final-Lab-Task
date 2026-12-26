"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { api, extractData, getErrorMessages, sortNewestFirst } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "@/custom_components/ErrorAlert";
import ProductCard from "@/custom_components/ProductCard";
import styles from "@/custom_components/Form.module.css";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  // GET /products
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

  // GET /products/search?keyword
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

  // PATCH /products/:id/toggle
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

  // DELETE /products/:id
  async function handleDelete(product: Product) {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setErrors([]);
    try {
      await api.delete(`/products/${product.id}`);
      setProducts(products.filter((p) => p.id !== product.id));
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <div style={{ display: "grid", gap: "var(--space-lg)" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "var(--space-md)",
        }}
      >
        <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Products</h1>
        <Link href="/products/new" className={styles.linkButton}>
          + Add Product
        </Link>
      </div>

      <form
        onSubmit={handleSearch}
        style={{ display: "flex", gap: "var(--space-sm)" }}
      >
        <input
          type="text"
          placeholder="Search by name..."
          aria-label="Search products"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className={styles.input}
          style={{ flex: 1 }}
        />
        <button type="submit" disabled={loading} className={styles.button}>
          Search
        </button>
      </form>

      {categories.length > 0 && (
        <p
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-sm)" }}
        >
          <span>Categories:</span>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              style={{ color: "var(--color-primary)" }}
            >
              {category}
            </Link>
          ))}
        </p>
      )}

      <ErrorAlert messages={errors} />

      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 && errors.length === 0 ? (
        <p>No products yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "var(--space-lg)",
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product}>
              <button
                type="button"
                onClick={() => handleToggle(product.id)}
                className={styles.secondary}
              >
                Toggle Active
              </button>
              <button
                type="button"
                onClick={() => handleDelete(product)}
                className={styles.danger}
              >
                Delete
              </button>
            </ProductCard>
          ))}
        </div>
      )}
    </div>
  );
}
