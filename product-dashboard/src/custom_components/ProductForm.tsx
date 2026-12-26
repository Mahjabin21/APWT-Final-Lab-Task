"use client";

import { useState, type FormEvent } from "react";
import type { ProductFormValues, ProductPayload } from "@/types/product";
import Button from "./Button";
import ErrorAlert from "./ErrorAlert";

type ProductFormProps = {
  initialValues: ProductFormValues;
  onSubmit: (payload: ProductPayload) => Promise<void>;
  submitLabel: string;
  errors: string[];
};

const inputBase =
  "mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 " +
  "focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-gray-100";
const inputOk =
  "border-gray-300 focus:border-brand focus:ring-brand/40 dark:border-gray-600";
const inputBad = "border-red-500 focus:border-red-500 focus:ring-red-400/40";
const labelClass = "block text-sm font-medium text-gray-700 dark:text-gray-200";

export default function ProductForm({
  initialValues,
  onSubmit,
  submitLabel,
  errors,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(initialValues);
  const [submitting, setSubmitting] = useState(false);

  function inputClass(field: keyof ProductFormValues) {
    const invalid = errors.some((message) => message.startsWith(field));
    return `${inputBase} ${invalid ? inputBad : inputOk}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload: ProductPayload = {
      name: values.name.trim(),
      category: values.category.trim(),
      isActive: values.isActive,
    };
    if (values.price !== "") payload.price = Number(values.price);
    if (values.stock !== "") payload.stock = Number(values.stock);
    if (values.description.trim() !== "")
      payload.description = values.description.trim();

    setSubmitting(true);
    await onSubmit(payload);
    setSubmitting(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      <ErrorAlert messages={errors} />

      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          type="text"
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          className={inputClass("name")}
        />
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Description <span className="text-gray-400">(optional)</span>
        </label>
        <textarea
          id="description"
          rows={3}
          value={values.description}
          onChange={(e) =>
            setValues({ ...values, description: e.target.value })
          }
          className={inputClass("description")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="price" className={labelClass}>
            Price
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            value={values.price}
            onChange={(e) => setValues({ ...values, price: e.target.value })}
            className={inputClass("price")}
          />
        </div>
        <div>
          <label htmlFor="stock" className={labelClass}>
            Stock <span className="text-gray-400">(optional)</span>
          </label>
          <input
            id="stock"
            type="number"
            step="1"
            value={values.stock}
            onChange={(e) => setValues({ ...values, stock: e.target.value })}
            className={inputClass("stock")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="category" className={labelClass}>
          Category
        </label>
        <input
          id="category"
          type="text"
          value={values.category}
          onChange={(e) => setValues({ ...values, category: e.target.value })}
          className={inputClass("category")}
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="isActive"
          type="checkbox"
          checked={values.isActive}
          onChange={(e) => setValues({ ...values, isActive: e.target.checked })}
          className="h-4 w-4 rounded border-gray-300 accent-brand"
        />
        <label htmlFor="isActive" className={labelClass}>
          Active
        </label>
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
