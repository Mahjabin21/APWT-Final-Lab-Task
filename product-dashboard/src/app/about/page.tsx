const studentName = "Maisha Mahjabin";
const studentId = "23-54978-3";

export default function AboutPage() {
  return (
    <div>
      <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>About</h1>
      <p>
        A Product Inventory dashboard built with the Next.js App Router,
        TypeScript and data from a NestJS API.
      </p>
      <p>Name: {studentName}</p>
      <p>ID: {studentId}</p>
    </div>
  );
}
