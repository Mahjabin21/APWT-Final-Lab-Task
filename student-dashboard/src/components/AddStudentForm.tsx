import { useStudents } from "../context/StudentContext";
import { useState, useEffect } from "react";
import type { FormEvent } from "react";

function AddStudentForm() {
  const { addStudent } = useStudents();

  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [major, setMajor] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [avatar, setAvatar] = useState("👩🏻‍💻");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Auto-dismiss success message after 3 seconds
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !id.trim() || !major.trim() || !cgpa) {
      setError("Please fill in all required fields.");
      setSuccess("");
      return;
    }

    const cgpaValue = Number(cgpa);

    if (isNaN(cgpaValue) || cgpaValue < 0 || cgpaValue > 4) {
      setError("CGPA must be between 0 and 4.");
      setSuccess("");
      return;
    }

    const newStudent = {
      name: name.trim(),
      id: id.trim(),
      major: major.trim(),
      cgpa: cgpaValue,
      avatar: avatar.trim() || "👩🏻‍💻",
      courses: [],
    };

    addStudent(newStudent);

    setSuccess("Student added successfully!");

    setName("");
    setId("");
    setMajor("");
    setCgpa("");
    setAvatar("👩🏻‍💻");
    setError("");
  };

  return (
    <section className="add-student-form">
      <h2>Add New Student</h2>

      {success && <p className="form-success">{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Student ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <input
          type="text"
          placeholder="Major"
          value={major}
          onChange={(e) => setMajor(e.target.value)}
        />

        <input
          type="number"
          placeholder="CGPA (0–4)"
          min="0"
          max="4"
          step="0.01"
          value={cgpa}
          onChange={(e) => setCgpa(e.target.value)}
        />

        <input
          type="text"
          placeholder="Avatar Emoji"
          value={avatar}
          onChange={(e) => setAvatar(e.target.value)}
        />

        {error && <p className="form-error">{error}</p>}

        <button type="submit">Add Student</button>
      </form>
    </section>
  );
}

export default AddStudentForm;
