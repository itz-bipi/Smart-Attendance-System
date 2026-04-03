const Student = require("../models/Student");

// Face Verification
exports.verifyFace = async (req, res) => {
  try {
    const { studentId, liveDescriptor } = req.body;

    // 1️⃣ Find student
    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    const storedDescriptor = student.faceDescriptor;

    if (!storedDescriptor || storedDescriptor.length === 0) {
      return res.status(400).json({
        message: "Face not registered"
      });
    }

    // 2️⃣ Calculate Euclidean Distance
    const distance = Math.sqrt(
      storedDescriptor.reduce((sum, val, i) => {
        return sum + Math.pow(val - liveDescriptor[i], 2);
      }, 0)
    );

    // 3️⃣ Threshold check
    if (distance < 0.6) {
      res.json({
        match: true,
        distance,
        message: "Face Matched ✅"
      });
    } else {
      res.json({
        match: false,
        distance,
        message: "Face Not Matched ❌"
      });
    }

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
