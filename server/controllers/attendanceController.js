const Attendance = require("../models/Attendance");
const QRSession = require("../models/QRSession");
const Student = require("../models/Student");
const Enrollment = require("../models/Enrollment");


// ================= MARK ATTENDANCE =================
exports.markAttendance = async (req, res) => {
  try {

    const studentId = req.user.id;
    const { token, liveDescriptor } = req.body;

    const session = await QRSession.findOne({ qrToken: token });

    if (!session) {
      return res.status(404).json({ message: "Invalid QR Session" });
    }

    if (new Date() > session.expiresAt) {
      return res.status(400).json({ message: "QR Expired" });
    }

    const classroomId = session.classroomId;

    const enrollment = await Enrollment.findOne({
      studentId,
      classroomId
    });

    if (!enrollment) {
      return res.status(403).json({
        message: "Student not enrolled in this class"
      });
    }

    const alreadyMarked = await Attendance.findOne({
      studentId,
      qrSessionId: session._id
    });

    if (alreadyMarked) {
      return res.status(400).json({
        message: "Attendance already marked"
      });
    }

    const student = await Student.findById(studentId);

    if (!student || !student.faceDescriptor.length) {
      return res.status(400).json({
        message: "Face not registered"
      });
    }

    if (!liveDescriptor || !liveDescriptor.length) {
      return res.status(400).json({
        message: "Live face data missing"
      });
    }

    const storedDescriptor = student.faceDescriptor;

    const distance = Math.sqrt(
      storedDescriptor.reduce((sum, val, i) => {
        return sum + Math.pow(val - liveDescriptor[i], 2);
      }, 0)
    );

    if (distance > 0.6) {
      return res.status(401).json({
        message: "Face verification failed"
      });
    }

    const attendance = new Attendance({
      studentId,
      classroomId,
      qrSessionId: session._id
    });

    await attendance.save();

    res.status(201).json({
      message: "Attendance marked successfully ✅"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};



// ================= TEACHER VIEW ATTENDANCE =================
exports.getAttendanceBySession = async (req, res) => {
  try {

    const { sessionId } = req.params;

    const session = await QRSession.findById(sessionId);

    if (!session) {
      return res.status(404).json({
        message: "Session not found"
      });
    }

    const classroomId = session.classroomId;

    const enrollments = await Enrollment.find({ classroomId })
      .populate("studentId", "name email rollNo");

    const attendanceRecords = await Attendance.find({
      qrSessionId: sessionId
    });

    const presentStudentIds = attendanceRecords.map(a =>
      a.studentId.toString()
    );

    const students = enrollments.map(enrollment => {

      const student = enrollment.studentId;

      return {
        studentId: student._id,
        name: student.name,
        rollNo: student.rollNo,
        status: presentStudentIds.includes(student._id.toString())
          ? "Present"
          : "Absent"
      };
    });

    const presentCount = students.filter(s => s.status === "Present").length;
    const absentCount = students.length - presentCount;

    res.json({
      totalStudents: students.length,
      present: presentCount,
      absent: absentCount,
      students
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};