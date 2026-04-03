const express = require("express");
const router = express.Router();

const {
  generateQR
} = require("../controllers/qrController");

// Route
router.post("/generate", generateQR);

module.exports = router;
