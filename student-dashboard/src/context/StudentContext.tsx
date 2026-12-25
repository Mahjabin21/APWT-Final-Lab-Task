import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { Students } from "../data/students";
import type { Student } from "../data/students";

export type SortOption = "default" | "name" | "cgpa";

interface StudentContextType {
  students: Student[];
  loading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: SortOption;
  setSortBy: (option: SortOption) => void;
  favorites: string[];
  favoriteCount: number;
  toggleFavorite: (id: string) => void;
  addStudent: (student: Student) => void;
  removeStudent: (id: string) => void;
  sortedStudents: Student[];
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

interface StudentProviderProps {
  children: ReactNode;
}

export function StudentProvider({ children }: StudentProviderProps) {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      const savedStudents = localStorage.getItem("students");

      if (savedStudents) {
        try {
          setStudents(JSON.parse(savedStudents));
        } catch {
          setStudents(Students);
        }
      } else {
        setStudents(Students);
      }

      setLoading(false);
      setIsInitialized(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students, isInitialized]);

  const toggleFavorite = (id: string) => {
    setFavorites((previousFavorites) =>
      previousFavorites.includes(id)
        ? previousFavorites.filter((favoriteId) => favoriteId !== id)
        : [...previousFavorites, id],
    );
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.major.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const addStudent = (student: Student) => {
    setStudents((previousStudents) => [...previousStudents, student]);
  };

  const removeStudent = (id: string) => {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id),
    );
  };
  const sortedStudents = [...filteredStudents];

  if (sortBy === "name") {
    sortedStudents.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy === "cgpa") {
    sortedStudents.sort((a, b) => b.cgpa - a.cgpa);
  }

  const favoriteCount = favorites.length;

  return (
    <StudentContext.Provider
      value={{
        students,
        loading,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favorites,
        favoriteCount,
        toggleFavorite,
        addStudent,
        removeStudent,
        sortedStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudents must be used inside StudentProvider");
  }

  return context;
}
