const express = require("express");
const router = express.Router();

const {
  registerStudent,
  registerFace,
  loginStudent
} = require("../controllers/studentController");

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/register-face", registerFace);


module.exports = router;
