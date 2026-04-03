const QRSession = require("../models/QRSession");
const Classroom = require("../models/Class");
const crypto = require("crypto");
const QRCode = require("qrcode");

// Generate QR Session
exports.generateQR = async (req, res) => {
  try {
    const { classroomId } = req.body;

    // 1️⃣ Check classroom exists
    const classroom = await Classroom.findById(classroomId);

    if (!classroom) {
      return res.status(404).json({
        message: "Classroom not found"
      });
    }

    // 2️⃣ Generate secure token
    const qrToken = crypto.randomBytes(16).toString("hex");

    // 3️⃣ Expiry 5 minutes
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // 4️⃣ Save session with classroomId
    const newSession = new QRSession({
      classroomId,
      qrToken,
      expiresAt
    });

    await newSession.save();

    // 5️⃣ Generate QR Image
    const qrImage = await QRCode.toDataURL(qrToken);

    res.status(201).json({
      message: "QR Generated",
      token: qrToken,
      qrImage,
      expiresAt
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};