const Enrollment = require("../models/Enrollment");

exports.joinClassroom = async (req, res) => {
  try {

    const { studentId, classroomId } = req.body;

    const enrollment = new Enrollment({
      studentId,
      classroomId
    });

    await enrollment.save();

    res.status(201).json({
      message: "Joined classroom successfully"
    });

  } catch (error) {

    if (error.code === 11000) {
      return res.status(400).json({
        message: "Student already enrolled in this classroom"
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};