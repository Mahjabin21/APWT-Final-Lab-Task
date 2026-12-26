import Link from "next/link";
import { buttonStyles } from "@/custom_components/Button";

export default function NotFound() {
  return (
    <div className="space-y-4 py-16 text-center">
      <p className="text-6xl font-bold text-brand dark:text-blue-400">404</p>
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-gray-600 dark:text-gray-400">
        The page you are looking for does not exist.
      </p>
      <Link href="/" className={buttonStyles("primary")}>
        Go home
      </Link>
    </div>
  );
}
