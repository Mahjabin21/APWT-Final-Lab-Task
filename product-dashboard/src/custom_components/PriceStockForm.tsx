"use client";

import { useState, type FormEvent } from "react";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import Button from "./Button";
import ErrorAlert from "./ErrorAlert";

type PriceStockFormProps = {
  product: Product;
  onSaved: () => void;
};

const inputBase =
  "mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 " +
  "focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-gray-100";
const inputOk =
  "border-gray-300 focus:border-brand focus:ring-brand/40 dark:border-gray-600";
const inputBad = "border-red-500 focus:border-red-500 focus:ring-red-400/40";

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
    return `${inputBase} ${invalid ? inputBad : inputOk}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
    >
      <h2 className="text-lg font-semibold">Quick update</h2>
      <ErrorAlert messages={errors} />
      {success && (
        <p className="text-sm text-green-700 dark:text-green-400">{success}</p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ps-price"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200"
          >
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
        <div>
          <label
            htmlFor="ps-stock"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200"
          >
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
      </div>

      <Button type="submit" disabled={saving}>
        {saving ? "Updating..." : "Update"}
      </Button>
    </form>
  );
}
