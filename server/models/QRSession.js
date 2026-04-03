const mongoose = require("mongoose");

const qrSessionSchema = new mongoose.Schema({

  // Reference to Classroom
  classroomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true
  },

  qrToken: {
    type: String,
    required: true,
    unique: true
  },

  expiresAt: {
    type: Date,
    required: true
  },

  isActive: {
    type: Boolean,
    default: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.models.QRSession || mongoose.model("QRSession", qrSessionSchema);