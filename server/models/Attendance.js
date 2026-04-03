const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true
  },

  classroomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true
  },

  qrSessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "QRSession",
    required: true
  },

  date: {
    type: Date,
    default: Date.now
  },

  status: {
    type: String,
    enum: ["Present"],
    default: "Present"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Attendance", attendanceSchema);