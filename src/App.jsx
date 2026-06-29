import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    if (editingStudent) {
      setStudents(students.map(s =>
        s.rollNo === student.rollNo ? student : s
      ));
      setEditingStudent(null);
    } else {
      setStudents([...students, student]);
    }
  };

  const deleteStudent = (rollNo) => {
    setStudents(students.filter(s => s.rollNo !== rollNo));
  };

  const editStudent = (student) => {
    setEditingStudent(student);
  };

  // 📊 Stats
  const totalMarks = students.reduce((sum, s) => sum + Number(s.marks), 0);
  const avgMarks = students.length ? (totalMarks / students.length).toFixed(2) : 0;

  return (
    <div className={darkMode ? "dark container" : "container"}>
      <h1>🎓 Student Management System</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <StudentForm 
        addStudent={addStudent} 
        editingStudent={editingStudent}
      />

      <input
        type="text"
        placeholder="🔍 Search student..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="stats">
        <p>📊 Total Marks: {totalMarks}</p>
        <p>📈 Average Marks: {avgMarks}</p>
      </div>

      <StudentList 
        students={students}
        deleteStudent={deleteStudent}
        editStudent={editStudent}
        search={search}
      />
    </div>
  );
}

export default App;