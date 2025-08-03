const Question = require("../models/Question");

exports.getQuizQuestions = async (req, res) => {
  const { tech, level } = req.query;
  const expLevel = parseInt(level);

  try {
    // Composite tech stack mapping
    const techMap = {
      mern: ["ReactJS", "node", "express", "mongodb"],
      fullstack: ["ReactJS", "node", "nextjs", "express", "mongodb"],
    };

    const techArray = techMap[tech?.toLowerCase()] || [tech?.toLowerCase()];
    // Fetch 40 current level questions
    const currentLevelQs = await Question.aggregate([
      { $match: { tech: { $in: techArray }, level: expLevel } },
      { $sample: { size: 40 } }
    ]);

    // Fetch 10 from one level below (basic understanding)
    const basicQs = await Question.aggregate([
      { $match: { tech: { $in: techArray }, level: expLevel - 1 } },
      { $sample: { size: 10 } }
    ]);

    let questions = [...currentLevelQs, ...basicQs];

    // If not enough, fill up to 50
    if (questions.length < 50) {
      const extraQs = await Question.aggregate([
        { $match: { tech: { $in: techArray } } },
        { $sample: { size: 50 - questions.length } }
      ]);
      questions.push(...extraQs);
    }

    // Hide correctAnswerIndex before sending to frontend
    const safeQuestions = questions.map(q => ({
      _id: q._id,
      tech: q.tech,
      question: q.question,
      options: q.options
    }));

    res.json({ questions: safeQuestions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to fetch quiz questions" });
  }
};
