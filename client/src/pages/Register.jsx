import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { registerStudent } from "../services/api";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await registerStudent(form);
    alert(res.message);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Student Register</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br />
      <input name="rollNo" placeholder="Roll No" onChange={handleChange} /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br />

      <button onClick={handleSubmit}>Register</button>

        <br /><br />

        <p>
        Already have an account?{" "}
        <button onClick={() => navigate("/")}>
            Login here
        </button>
        </p>
    </div>
  );
};

export default Register;