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

  async function replaceProduct(payload: ProductPayload) {
    setSaveErrors([]);
    try {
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
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href={`/products/${id}`}
        className="text-sm text-brand hover:underline dark:text-blue-400"
      >
        ← Back to details
      </Link>
      <h1 className="text-3xl font-bold">Edit Product</h1>

      <ErrorAlert messages={loadErrors} />

      {initialValues ? (
        <ProductForm
          initialValues={initialValues}
          onSubmit={replaceProduct}
          submitLabel="Save Changes"
          errors={saveErrors}
        />
      ) : (
        loadErrors.length === 0 && (
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        )
      )}
    </div>
  );
}
