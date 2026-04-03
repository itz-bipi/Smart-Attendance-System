const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({

  // e.g. BCA 3A Section A
  className: {
    type: String,
    required: true
  },

  // Reference to Subject model
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true
  },

  // Teacher who owns this class
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Teacher",
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Class", classSchema);