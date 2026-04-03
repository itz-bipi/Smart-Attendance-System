const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

//routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

const teacherRoutes = require("./routes/teacherRoutes");
app.use("/api/teachers", teacherRoutes);

const subjectRoutes = require("./routes/subjectRoutes");
app.use("/api/subjects", subjectRoutes);

const qrRoutes = require("./routes/qrRoutes");
app.use("/api/qr", qrRoutes);

const attendanceRoutes = require("./routes/attendanceRoutes");
app.use("/api/attendance", attendanceRoutes);

const faceRoutes = require("./routes/faceRoutes");
app.use("/api/face", faceRoutes);

const classRoutes = require("./routes/classRoutes");
app.use("/api/classes", classRoutes);

const enrollmentRoutes = require("./routes/enrollmentRoutes");
app.use("/api/enrollments", enrollmentRoutes);


// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// test route
app.get("/", (req, res) => {
  res.send("Smart Attendance Backend Running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
