"use client";

import { useState, type FormEvent } from "react";
import type { ProductFormValues, ProductPayload } from "@/types/product";
import ErrorAlert from "./ErrorAlert";
import styles from "./Form.module.css";

type ProductFormProps = {
  initialValues: ProductFormValues; // empty for "new", product data for "edit"
  onSubmit: (payload: ProductPayload) => Promise<void>; // the page sends the request
  submitLabel: string;
  errors: string[]; // backend validation messages
};

export default function ProductForm({
  initialValues,
  onSubmit,
  submitLabel,
  errors,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(initialValues);
  const [submitting, setSubmitting] = useState(false);

  // NestJS messages start with the field name ("price must be ..."),
  // so that input gets a red border.
  function inputClass(field: keyof ProductFormValues) {
    const invalid = errors.some((message) => message.startsWith(field));
    return invalid ? `${styles.input} ${styles.inputError}` : styles.input;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Inputs give text: turn price and stock into numbers.
    // Optional fields are only sent when they are filled in.
    const payload: ProductPayload = {
      name: values.name.trim(),
      category: values.category.trim(),
      isActive: values.isActive,
    };
    if (values.price !== "") payload.price = Number(values.price);
    if (values.stock !== "") payload.stock = Number(values.stock);
    if (values.description.trim() !== "") {
      payload.description = values.description.trim();
    }

    setSubmitting(true);
    await onSubmit(payload);
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <ErrorAlert messages={errors} />

      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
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

      <div className={styles.field}>
        <label htmlFor="description" className={styles.label}>
          Description (optional)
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

      <div className={styles.field}>
        <label htmlFor="price" className={styles.label}>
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

      <div className={styles.field}>
        <label htmlFor="stock" className={styles.label}>
          Stock (optional)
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

      <div className={styles.field}>
        <label htmlFor="category" className={styles.label}>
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

      <div className={styles.checkbox}>
        <input
          id="isActive"
          type="checkbox"
          checked={values.isActive}
          onChange={(e) => setValues({ ...values, isActive: e.target.checked })}
        />
        <label htmlFor="isActive" className={styles.label}>
          Active
        </label>
      </div>

      <button type="submit" disabled={submitting} className={styles.button}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
