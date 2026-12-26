"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, getErrorMessages } from "@/lib/api";
import type { ProductFormValues, ProductPayload } from "@/types/product";
import ProductForm from "@/custom_components/ProductForm";

const emptyValues: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  isActive: true,
};

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);

  // POST /products
  async function createProduct(payload: ProductPayload) {
    setErrors([]);
    try {
      await api.post("/products", payload);
      router.push("/products");
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <div style={{ display: "grid", gap: "var(--space-lg)" }}>
      <Link href="/products" style={{ color: "var(--color-primary)" }}>
        ← Back to products
      </Link>
      <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Add Product</h1>
      <ProductForm
        initialValues={emptyValues}
        onSubmit={createProduct}
        submitLabel="Create Product"
        errors={errors}
      />
    </div>
  );
}
