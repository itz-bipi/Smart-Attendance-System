import React, { useState } from "react";

const JoinClass = () => {
  const [classroomId, setClassroomId] = useState("");

  const handleJoin = async () => {
    const student = JSON.parse(localStorage.getItem("student"));

    if (!student) {
      alert("Please login first");
      return;
    }

    const res = await fetch("http://localhost:5000/api/enrollments/join", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentId: student.id,
        classroomId: classroomId,
      }),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Join Class</h2>

      <input
        type="text"
        placeholder="Enter Classroom ID"
        value={classroomId}
        onChange={(e) => setClassroomId(e.target.value)}
      />

      <br /><br />

      <button onClick={handleJoin}>
        Join
      </button>
    </div>
  );
};

export default JoinClass;