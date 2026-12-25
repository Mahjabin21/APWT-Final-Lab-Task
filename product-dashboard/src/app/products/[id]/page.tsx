import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <div>
      <Link href="/products" style={{ color: "var(--color-primary)" }}>
        ← Back to products
      </Link>
      <h1
        style={{
          fontSize: "2rem",
          fontWeight: 700,
          margin: "var(--space-md) 0",
        }}
      >
        {product.name}
      </h1>
      <ul>
        <li>ID: {product.id}</li>
        <li>Name: {product.name}</li>
        <li>Description: {product.description ?? "No description"}</li>
        <li>Price: ${product.price.toFixed(2)}</li>
        <li>Stock: {product.stock}</li>
        <li>Category: {product.category}</li>
        <li>Status: {product.isActive ? "Active" : "Inactive"}</li>
        <li>Created at: {product.createdAt}</li>
        <li>Updated at: {product.updatedAt}</li>
      </ul>
    </div>
  );
}
