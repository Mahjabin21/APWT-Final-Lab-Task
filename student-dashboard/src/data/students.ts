export interface Student {
  name: string;
  id: string;
  avatar: string;
  cgpa: number;
  major: string;
  courses: {
    courseName: string;
    color: string;
  }[];
}

export const Students: Student[] = [
  {
    name: "Maisha Mahjabin",
    id: "23-54978-3",
    avatar: "👩🏻‍💻",
    cgpa: 3.77,
    major: "Software Engineering",
    courses: [
      { courseName: "APWT", color: "#318bff" },
      { courseName: "NLP", color: "#048230" },
    ],
  },
  {
    name: "Israt Jahan Surovy",
    id: "23-54972-3",
    avatar: "👩🏻‍💻",
    cgpa: 3.87,
    major: "Software Engineering",
    courses: [
      { courseName: "APWT", color: "#318bff" },
      { courseName: "NLP", color: "#048230" },
    ],
  },
  {
    name: "Mishal",
    id: "24-55979-1",
    avatar: "👨🏻‍💻",
    cgpa: 3.61,
    major: "Software Engineering",
    courses: [
      { courseName: "APWT", color: "#318bff" },
      { courseName: "OS", color: "#048230" },
    ],
  },
  {
    name: "Arnisha Ahmed Nourin",
    id: "23-52532-2",
    avatar: "👩🏻‍💻",
    cgpa: 3.91,
    major: "Software Engineering",
    courses: [
      { courseName: "APWT", color: "#318bff" },
      { courseName: "CVPR", color: "#048230" },
    ],
  },
];
