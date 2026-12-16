const mongoose = require("mongoose");

const questSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Question Must have value"],
      unique: true,
    },
    options: {
      type: [String], //to tell mongoose that all array elements are string
      required: [true, "Question Must have some Options to Choice the Answer"],
    },
    correctAnswer: {
      type: String,
      required: [true, "Question Must have Answer"],
      validate: {
        validator: function (el) {
          const options = this.get("options");
          return options && options.includes(el);
        },
        message: "The correct answer must be one of the options",
      },
    },
    category: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: [true, "A question must have a difficulty!"],
      default: "easy",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

const Question = mongoose.model("Question", questSchema);

module.exports = Question;
