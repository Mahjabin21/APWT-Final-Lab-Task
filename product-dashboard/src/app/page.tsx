import Link from "next/link";
import HomeStats from "@/custom_components/HomeStats";
import { buttonStyles } from "@/custom_components/Button";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold text-blue-600 sm:text-5xl dark:text-blue-400">
          Product Inventory Dashboard
        </h1>
        <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          Track every product, its stock and its status in one place.
        </p>
        <Link href="/products" className={buttonStyles("primary")}>
          View products
        </Link>
      </section>

      <HomeStats />
    </div>
  );
}
