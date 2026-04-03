const Subject = require("../models/Subject");

// Create Subject
exports.createSubject = async (req, res) => {
  try {
    const {
      subjectName,
      subjectCode,
      teacherId,
      className
    } = req.body;

    // Check duplicate subject code
    const existingSubject = await Subject.findOne({ subjectCode });

    if (existingSubject) {
      return res.status(400).json({
        message: "Subject already exists"
      });
    }

    // Create subject object
    const newSubject = new Subject({
      subjectName,
      subjectCode,
      teacherId,
      className
    });

    // Save to DB
    await newSubject.save();

    res.status(201).json({
      message: "Subject created successfully",
      subject: newSubject
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
