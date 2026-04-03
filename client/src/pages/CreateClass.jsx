import React, { useState } from "react";

const CreateClass = () => {
  const [form, setForm] = useState({
    className: "",
    subjectId: "",
    teacherId: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async () => {
    const res = await fetch("http://localhost:5000/api/classes/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);
    console.log(data);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Create Class</h2>

      <input
        name="className"
        placeholder="Class Name"
        onChange={handleChange}
      /><br />

      <input
        name="subjectId"
        placeholder="Subject ID"
        onChange={handleChange}
      /><br />

      <input
        name="teacherId"
        placeholder="Teacher ID"
        onChange={handleChange}
      /><br />

      <br />

      <button onClick={handleCreate}>
        Create Class
      </button>
    </div>
  );
};

export default CreateClass;