const Student = require("../models/Student");
const jwt = require("jsonwebtoken");


// =====================================================
// 📌 Register Student
// =====================================================
exports.registerStudent = async (req, res) => {
  try {
    const { name, rollNo, email, password } = req.body;

    // Check duplicate email
    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        message: "Student already exists"
      });
    }

    // Create new student
    const newStudent = new Student({
      name,
      rollNo,
      email,
      password
    });

    await newStudent.save();

    res.status(201).json({
      message: "Student registered successfully",
      student: {
        id: newStudent._id,
        name: newStudent.name,
        email: newStudent.email,
        rollNo: newStudent.rollNo
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};



// =====================================================
// 📌 Student Login (JWT)
// =====================================================
exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if student exists
    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    // Compare password
    const isMatch = await student.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful ✅",
      role: "student",   // 🔥 ADD THIS
      token,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        rollNo: student.rollNo
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};



// =====================================================
// 📌 Register Face Descriptor
// =====================================================
exports.registerFace = async (req, res) => {
  try {

    const { studentId, faceDescriptor } = req.body;

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    student.faceDescriptor = faceDescriptor;
    await student.save();

    res.json({
      message: "Face registered successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};