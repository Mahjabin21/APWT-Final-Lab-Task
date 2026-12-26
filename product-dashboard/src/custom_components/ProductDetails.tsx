"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, extractData, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import Button, { buttonStyles } from "./Button";
import ErrorAlert from "./ErrorAlert";
import PriceStockForm from "./PriceStockForm";
import StatusPills from "./StatusPills";

type ProductDetailsProps = {
  id: string;
};

export default function ProductDetails({ id }: ProductDetailsProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(extractData<Product>(response.data));
        setErrors([]);
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id, reloadCount]);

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
    <Link
      href="/products"
      className="text-sm text-brand hover:underline dark:text-blue-400"
    >
      ← Back to products
    </Link>
  );

  if (loading) {
    return <p className="text-gray-600 dark:text-gray-400">Loading...</p>;
  }

  if (!product) {
    return (
      <div className="space-y-4">
        {backLink}
        <h1 className="text-2xl font-bold">Product not found</h1>
        <ErrorAlert messages={errors} />
      </div>
    );
  }

  const rows: [string, string][] = [
    ["ID", String(product.id)],
    ["Name", product.name],
    ["Description", product.description ?? "No description"],
    ["Price", `$${Number(product.price).toFixed(2)}`],
    ["Stock", String(product.stock)],
    ["Category", product.category],
    ["Status", product.isActive ? "Active" : "Inactive"],
    [
      "Created at",
      product.createdAt ? new Date(product.createdAt).toLocaleString() : "-",
    ],
    ["Updated at", new Date(product.updatedAt).toLocaleString()],
  ];

  return (
    <div className="space-y-6">
      {backLink}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <StatusPills isActive={product.isActive} stock={product.stock} />
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleToggle}>
            Toggle Active
          </Button>
          <Link
            href={`/products/${product.id}/edit`}
            className={buttonStyles("primary")}
          >
            Edit
          </Link>
        </div>
      </div>

      <ErrorAlert messages={errors} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <dl
          className={`divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white shadow-sm lg:col-span-2 dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-900 ${
            product.isActive ? "" : "opacity-60"
          }`}
        >
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-3 gap-4 px-5 py-3 text-sm"
            >
              <dt className="font-medium text-gray-500 dark:text-gray-400">
                {label}
              </dt>
              <dd className="col-span-2 break-words">{value}</dd>
            </div>
          ))}
        </dl>

        <PriceStockForm
          product={product}
          onSaved={() => setReloadCount(reloadCount + 1)}
        />
      </div>
    </div>
  );
}
