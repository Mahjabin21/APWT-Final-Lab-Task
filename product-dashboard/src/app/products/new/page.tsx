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
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/products"
        className="text-sm text-brand hover:underline dark:text-blue-400"
      >
        ← Back to products
      </Link>
      <h1 className="text-3xl font-bold">Add Product</h1>
      <ProductForm
        initialValues={emptyValues}
        onSubmit={createProduct}
        submitLabel="Create Product"
        errors={errors}
      />
    </div>
  );
}
