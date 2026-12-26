import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  children?: ReactNode;
};

export default function ProductCard({ product, children }: ProductCardProps) {
  return (
    <article
      className={`${styles.card} ${product.isActive ? "" : styles.faded}`}
    >
      <h2 className={styles.name}>{product.name}</h2>
      <p className={styles.meta}>Category: {product.category}</p>
      <p className={styles.meta}>Price: ${Number(product.price).toFixed(2)}</p>
      <p className={styles.meta}>Stock: {product.stock}</p>
      <p>{product.description ?? "No description"}</p>
      <p className={product.isActive ? styles.active : styles.inactive}>
        {product.isActive ? "Active" : "Inactive"}
      </p>
      <Link href={`/products/${product.id}`} className={styles.link}>
        View details →
      </Link>
      {children && <div className={styles.actions}>{children}</div>}
    </article>
  );
}
