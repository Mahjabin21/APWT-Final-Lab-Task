import HomeStats from "@/custom_components/HomeStats";

export default function HomePage() {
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
      <HomeStats />
    </div>
  );
}
