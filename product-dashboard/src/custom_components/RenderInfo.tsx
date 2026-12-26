type RenderInfoProps = {
  label: string;
};

export default function RenderInfo({ label }: RenderInfoProps) {
  const renderedAt = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Dhaka",
  });

  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-100">
      <span className="font-semibold">{label}</span> — rendered on the server at{" "}
      {renderedAt}
    </div>
  );
}
