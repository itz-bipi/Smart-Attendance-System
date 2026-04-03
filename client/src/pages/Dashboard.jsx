import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const role = localStorage.getItem("role"); // 🔥 GET ROLE

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Dashboard</h2>
      <p>You are logged in ✅</p>

      <br />

      {/* 👨‍🎓 STUDENT FEATURES */}
      {role === "student" && (
        <>
          <button onClick={() => navigate("/join")}>
            Join Class
          </button>

          <br /><br />

          <button onClick={() => navigate("/face")}>
            Register Face
          </button>
        </>
      )}

      {/* 👨‍🏫 TEACHER FEATURES */}
      {role === "teacher" && (
        <>
          <button onClick={() => navigate("/create-class")}>
            Create Class
          </button>

          <br /><br />

          <button onClick={() => navigate("/generate-qr")}>
            Generate QR
          </button>
        </>
      )}
    </div>
  );
};

export default Dashboard;