import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>404 — Not found</h1>
      <p>This page or product does not exist.</p>
      <Link href="/" style={{ color: "var(--color-primary)" }}>Go home</Link>
    </div>
  );
}
