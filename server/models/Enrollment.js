const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({

  // Student who joined
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  // Classroom joined
  classroomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true
  },

  // Join time
  joinedAt: {
    type: Date,
    default: Date.now
  }

});

// Prevent duplicate enrollment
enrollmentSchema.index({ studentId: 1, classroomId: 1 }, { unique: true });

module.exports = mongoose.model("Enrollment", enrollmentSchema);