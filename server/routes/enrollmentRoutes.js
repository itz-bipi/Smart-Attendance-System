const express = require("express");
const router = express.Router();

const { joinClassroom } = require("../controllers/enrollmentController");

router.post("/join", joinClassroom);

module.exports = router;