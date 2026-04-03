const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const studentSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    trim: true
  },

  rollNo: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },

  faceDescriptor: {
    type: [Number],
    default: []
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});


/*
 🔐 Password Hashing Before Save
 Using async middleware (NO next() needed)
*/
studentSchema.pre("save", async function () {

  // Only hash if password is modified
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);

});


/*
 🔐 Compare Entered Password with Hashed Password
*/
studentSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


module.exports = mongoose.model("Student", studentSchema);