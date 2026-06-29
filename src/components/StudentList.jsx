import React from "react";

function StudentList({ students, deleteStudent, editStudent, search }) {

  const getGrade = (marks) => {
    if (marks >= 90) return "A+";
    if (marks >= 75) return "A";
    if (marks >= 60) return "B";
    if (marks >= 40) return "C";
    return "Fail";
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    return <p>No students found.</p>;
  }

  const topper = Math.max(...students.map(s => s.marks));

  return (
    <table>
      <thead>
        <tr>
          <th>Roll</th>
          <th>Name</th>
          <th>Marks</th>
          <th>Grade</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {filtered.map((s) => (
          <tr key={s.rollNo} className={s.marks == topper ? "topper" : ""}>
            <td>{s.rollNo}</td>
            <td>{s.name}</td>
            <td>{s.marks}</td>
            <td>{getGrade(s.marks)}</td>
            <td>
              <button onClick={() => editStudent(s)}>✏️</button>
              <button onClick={() => deleteStudent(s.rollNo)}>❌</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;