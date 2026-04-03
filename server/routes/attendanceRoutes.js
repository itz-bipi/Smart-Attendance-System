const express = require("express");
const router = express.Router();

const { 
  markAttendance,
  getAttendanceBySession   // 👈 new function added
} = require("../controllers/attendanceController");

const { verifyStudentToken } = require("../middleware/authMiddleware");

// 🔐 Student marks attendance
router.post("/mark", verifyStudentToken, markAttendance);

// 🧑‍🏫 Teacher views attendance by session
router.get("/session/:sessionId", getAttendanceBySession);

module.exports = router;