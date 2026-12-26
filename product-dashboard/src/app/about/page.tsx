const studentName = "Maisha Mahjabin";
const studentId = "23-54978-3";

export default function AboutPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold">About</h1>
      <p className="text-gray-700 dark:text-gray-300">
        A Product Inventory Dashboard built with the Next.js App Router,
        TypeScript, Axios and Tailwind CSS. It manages products stored in a
        NestJS + PostgreSQL API.
      </p>
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <p>
          <span className="font-medium">Name:</span> {studentName}
        </p>
        <p>
          <span className="font-medium">ID:</span> {studentId}
        </p>
      </div>
    </div>
  );
}
