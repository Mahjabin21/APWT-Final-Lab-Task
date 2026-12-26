export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-3 h-5 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
      <div className="mb-4 h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
      <div className="mb-2 h-3 w-full rounded bg-gray-200 dark:bg-gray-700" />
      <div className="mb-4 h-3 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
      <div className="h-8 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
    </div>
  );
}

export function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
