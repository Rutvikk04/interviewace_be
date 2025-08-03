const express = require("express");
const router = express.Router();
const { getQuizQuestions } = require("../controllers/quizController");
const auth = require("../middleware/auth");

router.get("/questions",auth, getQuizQuestions);

module.exports = router;
