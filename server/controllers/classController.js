const Class = require("../models/Class");

exports.createClass = async (req, res) => {
  try {

    const { className, subjectId, teacherId } = req.body;

    // Validation check
    if (!className || !subjectId || !teacherId) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const newClass = new Class({
      className,
      subjectId,
      teacherId
    });

    await newClass.save();

    res.status(201).json({
      message: "Class created successfully",
      class: newClass
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};