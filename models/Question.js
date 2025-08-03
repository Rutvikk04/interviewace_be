const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  tech: { type: String, required: true }, // e.g., 'react', 'node', 'mern'
  level: { type: Number, required: true }, // 1, 2, or 3
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswerIndex: { type: Number, required: true },
});

module.exports = mongoose.model("Question", questionSchema);
