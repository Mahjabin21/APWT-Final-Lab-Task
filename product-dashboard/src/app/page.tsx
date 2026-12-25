import { products } from "@/data/products";

export default function HomePage() {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div>
      <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>
        Product Inventory Dashboard
      </h1>
      <p
        style={{ color: "var(--color-muted)", marginBottom: "var(--space-lg)" }}
      >
        Track every product, its stock and its status in one place.
      </p>
      <ul>
        <li>Total products: {totalProducts}</li>
        <li>Active products: {activeProducts}</li>
        <li>Total stock: {totalStock}</li>
      </ul>
    </div>
  );
}
