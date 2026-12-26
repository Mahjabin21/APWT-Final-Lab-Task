export default function HelpPage() {
  const steps = [
    "Start PostgreSQL and the NestJS backend on port 4000.",
    "Open Products to see all products, newest first.",
    "Use the search box to find products by name. Clear it and press Search to see all again.",
    "Click a category to see only the products in that category.",
    "Click “Add Product” to create a product, or “View details” to update price and stock, toggle it or edit it.",
    "Use the 🌙 / ☀️ button in the navbar to switch between light and dark mode.",
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">Help</h1>
      <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
