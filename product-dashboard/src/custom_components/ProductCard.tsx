import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/types/product";
import StatusPills from "./StatusPills";

type ProductCardProps = {
  product: Product;
  children?: ReactNode;
};

export default function ProductCard({ product, children }: ProductCardProps) {
  return (
    <article
      className={`flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900 ${
        product.isActive ? "" : "opacity-60"
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <span className="shrink-0 text-lg font-bold text-brand dark:text-blue-400">
          ${Number(product.price).toFixed(2)}
        </span>
      </div>

      <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">
        {product.category} · Stock: {product.stock}
      </p>

      <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">
        {product.description ?? "No description"}
      </p>

      <div className="mb-4">
        <StatusPills isActive={product.isActive} stock={product.stock} />
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2">
        <Link
          href={`/products/${product.id}`}
          className="text-sm font-medium text-brand hover:text-brand-dark hover:underline dark:text-blue-400 dark:hover:text-blue-300"
        >
          View details →
        </Link>
        {children && <div className="ml-auto flex gap-2">{children}</div>}
      </div>
    </article>
  );
}
