"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api, extractData, getErrorMessages } from "@/lib/api";
import type {
  Product,
  ProductFormValues,
  ProductPayload,
} from "@/types/product";
import ErrorAlert from "./ErrorAlert";
import ProductForm from "./ProductForm";

type EditProductProps = {
  id: string;
};

export default function EditProduct({ id }: EditProductProps) {
  const router = useRouter();
  const [initialValues, setInitialValues] = useState<ProductFormValues | null>(
    null,
  );
  const [loadErrors, setLoadErrors] = useState<string[]>([]);
  const [saveErrors, setSaveErrors] = useState<string[]>([]);

  // GET /products/:id — fill the form with the current values
  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        const product = extractData<Product>(response.data);
        setInitialValues({
          name: product.name,
          description: product.description ?? "",
          price: String(Number(product.price)),
          stock: String(product.stock),
          category: product.category,
          isActive: product.isActive,
        });
      } catch (error) {
        setLoadErrors(getErrorMessages(error));
      }
    }
    loadProduct();
  }, [id]);

  // PUT /products/:id — replace all editable fields (never id/createdAt/updatedAt)
  async function replaceProduct(payload: ProductPayload) {
    setSaveErrors([]);
    try {
      // Empty description means "no description", so send null
      await api.put(`/products/${id}`, {
        ...payload,
        description: payload.description ?? null,
      });
      router.push(`/products/${id}`);
    } catch (error) {
      setSaveErrors(getErrorMessages(error));
    }
  }

  return (
    <div style={{ display: "grid", gap: "var(--space-lg)" }}>
      <Link href={`/products/${id}`} style={{ color: "var(--color-primary)" }}>
        ← Back to details
      </Link>
      <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Edit Product</h1>

      <ErrorAlert messages={loadErrors} />

      {initialValues ? (
        <ProductForm
          initialValues={initialValues}
          onSubmit={replaceProduct}
          submitLabel="Save Changes"
          errors={saveErrors}
        />
      ) : (
        loadErrors.length === 0 && <p>Loading...</p>
      )}
    </div>
  );
}
