const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { submitQuiz, getUserResults } = require("../controllers/resultController");

router.post("/submit", auth, submitQuiz);
router.get("/my", auth, getUserResults);

module.exports = router;
