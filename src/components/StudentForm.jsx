import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, editingStudent }) {
  const [rollNo, setRollNo] = useState("");
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setRollNo(editingStudent.rollNo);
      setName(editingStudent.name);
      setMarks(editingStudent.marks);
    }
  }, [editingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!rollNo || !name || !marks) {
      alert("All fields required!");
      return;
    }

    if (marks < 0 || marks > 100) {
      alert("Marks must be 0-100");
      return;
    }

    addStudent({ rollNo, name, marks });

    setRollNo("");
    setName("");
    setMarks("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input value={rollNo} onChange={e => setRollNo(e.target.value)} placeholder="Roll No" />
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <input type="number" value={marks} onChange={e => setMarks(e.target.value)} placeholder="Marks" />
      <button type="submit">
        {editingStudent ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default StudentForm;