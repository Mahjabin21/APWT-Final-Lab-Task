import Link from "next/link";

const pages = [
  {
    href: "/rendering/csr",
    title: "CSR — Client-Side Rendering",
    text: "The browser downloads an empty page, then loads the products with Axios.",
  },
  {
    href: "/rendering/ssr",
    title: "SSR — Server-Side Rendering",
    text: "The server loads the products on every request and sends finished HTML.",
  },
  {
    href: "/rendering/ssg",
    title: "SSG — Static Site Generation",
    text: "The products are loaded once during the build and saved as static HTML.",
  },
];

export default function RenderingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Rendering</h1>
      <p className="text-gray-600 dark:text-gray-400">
        The same product data, rendered three ways. Test with{" "}
        <code>npm run build</code> and <code>npm start</code>, not{" "}
        <code>npm run dev</code>.
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-brand hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-400"
          >
            <h2 className="mb-2 font-semibold text-brand dark:text-blue-400">
              {page.title}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {page.text}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
