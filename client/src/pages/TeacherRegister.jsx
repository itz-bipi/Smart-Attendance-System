import React, { useState } from "react";

const TeacherRegister = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    subject: "",
    department: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:5000/api/teachers/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Teacher Register</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br />
      <input name="subject" placeholder="Subject" onChange={handleChange} /><br />
      <input name="department" placeholder="Department" onChange={handleChange} /><br />

      <br />
      <button onClick={handleSubmit}>Register</button>
    </div>
  );
};

export default TeacherRegister;