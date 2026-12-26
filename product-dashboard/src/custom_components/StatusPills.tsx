type StatusPillsProps = {
  isActive: boolean;
  stock: number;
};

export default function StatusPills({ isActive, stock }: StatusPillsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {isActive ? (
        <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-green-900 dark:text-green-200">
          Active
        </span>
      ) : (
        <span className="rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-semibold text-gray-700 dark:bg-gray-700 dark:text-gray-200">
          Inactive
        </span>
      )}
      {stock < 10 && (
        <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800 dark:bg-red-900 dark:text-red-200">
          Low stock
        </span>
      )}
    </div>
  );
}
