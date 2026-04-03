import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import FaceRegister from "./pages/FaceRegister";
import JoinClass from "./pages/JoinClass";
import CreateClass from "./pages/CreateClass";
import GenerateQR from "./pages/GenerateQR";
import TeacherLogin from "./pages/TeacherLogin";
import TeacherRegister from "./pages/TeacherRegister";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/face" element={<FaceRegister />} />
        <Route path="/join" element={<JoinClass />} />
        <Route path="/create-class" element={<CreateClass />} />
        <Route path="/generate-qr" element={<GenerateQR />} />
        <Route path="/teacher-login" element={<TeacherLogin />} />
        <Route path="/teacher-register" element={<TeacherRegister />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;