const Result = require("../models/Result");
const Question = require("../models/Question");

exports.submitQuiz = async (req, res) => {
    const { answers, tech, level } = req.body;
    const userId = req.user.id; // comes from auth middleware

    try {
        let score = 0;

        // Extract question IDs
        const questionIds = answers.map(a => a.questionId);

        // Fetch all questions in one query
        const questions = await Question.find({ _id: { $in: questionIds } });

        // Convert to a map for quick lookup
        const questionMap = {};
        questions.forEach(q => {
            questionMap[q._id.toString()] = q;
        });

        // Compare answers
        answers.forEach(({ questionId, selectedIndex }) => {
            const question = questionMap[questionId];
            if (question && question.correctAnswerIndex === selectedIndex) {
                score++;
            }
        });

        const percentage = Math.round((score / answers.length) * 100);

        const result = await Result.create({
            user: userId,
            tech,
            level,
            score,
            total: answers.length,
            percentage,
        });

        res.status(201).json({ msg: "Result saved", percentage, score });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Failed to submit quiz" });
    }
};

exports.getUserResults = async (req, res) => {
    try {
        const userId = req.user.id;
        const results = await Result.find({ user: userId })
            .sort({ submittedAt: -1 }); // most recent first

        res.json({ results });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: "Failed to fetch user results" });
    }
};

