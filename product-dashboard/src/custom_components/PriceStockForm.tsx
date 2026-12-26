"use client";

import { useState, type FormEvent } from "react";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "./ErrorAlert";
import styles from "./Form.module.css";

type PriceStockFormProps = {
  product: Product;
  onSaved: () => void; // the details page loads its data again
};

export default function PriceStockForm({
  product,
  onSaved,
}: PriceStockFormProps) {
  const [price, setPrice] = useState(String(Number(product.price)));
  const [stock, setStock] = useState(String(product.stock));
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setErrors([]);
    setSuccess("");
    try {
      // PATCH = partial update: send ONLY price and stock
      await api.patch(`/products/${product.id}`, {
        price: Number(price),
        stock: Number(stock),
      });
      setSuccess("Price and stock updated.");
      onSaved();
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setSaving(false);
    }
  }

  function inputClass(field: string) {
    const invalid = errors.some((message) => message.startsWith(field));
    return invalid ? `${styles.input} ${styles.inputError}` : styles.input;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      <h2 style={{ fontWeight: 600 }}>Update price and stock</h2>
      <ErrorAlert messages={errors} />
      {success && <p className={styles.success}>{success}</p>}

      <div className={styles.field}>
        <label htmlFor="ps-price" className={styles.label}>
          Price
        </label>
        <input
          id="ps-price"
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className={inputClass("price")}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="ps-stock" className={styles.label}>
          Stock
        </label>
        <input
          id="ps-stock"
          type="number"
          step="1"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className={inputClass("stock")}
        />
      </div>

      <button type="submit" disabled={saving} className={styles.button}>
        {saving ? "Updating..." : "Update"}
      </button>
    </form>
  );
}
