const Teacher = require("../models/Teacher");

// Register Teacher
exports.registerTeacher = async (req, res) => {
  try {
    const { name, email, password, subject, department } = req.body;

    // Duplicate email check
    const existingTeacher = await Teacher.findOne({ email });

    if (existingTeacher) {
      return res.status(400).json({
        message: "Teacher already exists"
      });
    }

    // Create teacher object
    const newTeacher = new Teacher({
      name,
      email,
      password,
      subject,
      department
    });

    // Save to DB
    await newTeacher.save();

    res.status(201).json({
      message: "Teacher registered successfully",
      teacher: newTeacher
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};


// Login Teacher
exports.loginTeacher = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check teacher exist
    const teacher = await Teacher.findOne({ email });

    if (!teacher) {
      return res.status(404).json({
        message: "Teacher not found"
      });
    }

    // Check password match
    if (teacher.password !== password) {
      return res.status(401).json({
        message: "Invalid credentials"
      });
    }

    res.status(200).json({
    message: "Login successful",
    role: "teacher",   // 🔥 ADD THIS
    teacher
  });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
