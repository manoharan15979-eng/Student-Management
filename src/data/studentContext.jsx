
/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";
import initialStudents from "./students";

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("student_records");
      if (!saved) return initialStudents;

      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) {
        console.error("Saved student data must be an array.");
        return initialStudents;
      }

      return parsed;
    } catch (error) {
      console.error("Unable to load saved student data:", error);
      return initialStudents;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "student_records",
        JSON.stringify(students)
      );
    } catch (error) {
      console.error("Unable to save student data:", error);
    }
  }, [students]);

  function addStudent(student) {
    setStudents((previous) => {
      const nextIdNumber = previous.reduce((highest, currentStudent) => {
        const match = /^STU(\d+)$/.exec(currentStudent.id);
        return match ? Math.max(highest, Number(match[1])) : highest;
      }, 0) + 1;

      return [
        ...previous,
        {
          ...student,
          enrolledOn: new Date().toISOString(),
          id: `STU${String(nextIdNumber).padStart(3, "0")}`
        }
      ];
    });
  }

  function updateStudent(id, updatedData) {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === id
          ? { ...student, ...updatedData }
          : student
      )
    );
  }

  function deleteStudent(id) {
    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );
  }

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        updateStudent,
        deleteStudent
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudents must be inside StudentProvider");
  }

  return context;
}
