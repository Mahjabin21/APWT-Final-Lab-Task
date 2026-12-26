"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, extractData, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "./ErrorAlert";
import PriceStockForm from "./PriceStockForm";
import styles from "./Form.module.css";

type ProductDetailsProps = {
  id: string; // from the URL, so it is text
};

export default function ProductDetails({ id }: ProductDetailsProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  // Changing this number runs the effect again = load the data again
  const [reloadCount, setReloadCount] = useState(0);

  // GET /products/:id
  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(extractData<Product>(response.data));
        setErrors([]);
      } catch (error) {
        setErrors(getErrorMessages(error)); // 404 → "Product with id 999 not found"
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id, reloadCount]);

  // PATCH /products/:id/toggle — update the screen without reloading
  async function handleToggle() {
    if (!product) return;
    try {
      const response = await api.patch(`/products/${product.id}/toggle`);
      setProduct(extractData<Product>(response.data));
      setErrors([]);
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  const backLink = (
    <Link href="/products" style={{ color: "var(--color-primary)" }}>
      ← Back to products
    </Link>
  );

  if (loading) return <p>Loading...</p>;

  if (!product) {
    return (
      <div style={{ display: "grid", gap: "var(--space-md)" }}>
        {backLink}
        <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Product not found</h1>
        <ErrorAlert messages={errors} />
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: "var(--space-lg)" }}>
      {backLink}
      <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>{product.name}</h1>

      <div style={{ display: "flex", gap: "var(--space-sm)" }}>
        <button
          type="button"
          onClick={handleToggle}
          className={styles.secondary}
        >
          Toggle Active
        </button>
        <Link
          href={`/products/${product.id}/edit`}
          className={styles.linkButton}
        >
          Edit
        </Link>
      </div>

      <ErrorAlert messages={errors} />

      <ul style={{ opacity: product.isActive ? 1 : 0.6 }}>
        <li>ID: {product.id}</li>
        <li>Name: {product.name}</li>
        <li>Description: {product.description ?? "No description"}</li>
        <li>Price: ${Number(product.price).toFixed(2)}</li>
        <li>Stock: {product.stock}</li>
        <li>Category: {product.category}</li>
        <li>Status: {product.isActive ? "Active" : "Inactive"}</li>
        <li>
          Created at:{" "}
          {product.createdAt
            ? new Date(product.createdAt).toLocaleString()
            : "-"}
        </li>
        <li>Updated at: {new Date(product.updatedAt).toLocaleString()}</li>
      </ul>

      <PriceStockForm
        product={product}
        onSaved={() => setReloadCount(reloadCount + 1)}
      />
    </div>
  );
}
