import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { loginStudent } from "../services/api";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await loginStudent(form);

    if (res.token) {
      // Save token
      localStorage.setItem("token", res.token);
      localStorage.setItem("role", res.role);   // 🔥 ADD THIS

      if (res.role === "student") {
        localStorage.setItem("student", JSON.stringify(res.student));
      }

      alert("Login successful");
      navigate("/dashboard");
    } else {
      alert(res.message);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Student Login</h2>

      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br />

      <button onClick={handleSubmit}>Login</button>


        <br /><br />

        <button onClick={() => navigate("/teacher-login")}>
          Login as Teacher
        </button>

        <br /><br />

        <p>
          Don't have an account?{" "}
          <button onClick={() => navigate("/register")}>
            Student Register
          </button>
        </p>

        <p>
          Teacher?{" "}
          <button onClick={() => navigate("/teacher-register")}>
            Register here
          </button>
        </p>
    </div>
  );
};

export default Login;