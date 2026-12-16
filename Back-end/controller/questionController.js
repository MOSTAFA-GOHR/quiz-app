//local models
const Question = require("../models/questionModel");
const ApiFeatures = require("../utils/ApiFeatures");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");

// controllers
exports.getAllQuestions = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Question.find(), req.query)
    .filter()
    .sort()
    .limitFields();

  await features.pagination();

  const questions = await features.query;

  res.status(200).json({
    status: "success",
    result: questions.length,
    data: {
      questions: questions,
    },
  });
});

exports.createQuestion = catchAsync(async (req, res, next) => {
  const newQuest = await Question.create({
    question: req.body.question,
    options: req.body.options,
    correctAnswer: req.body.correctAnswer,
    category: req.body.category,
    difficulty: req.body.difficulty,
  });

  res.status(201).json({
    status: "success",
    data: {
      question: newQuest,
    },
  });
});

exports.getOneQuestion = catchAsync(async (req, res, next) => {
  const quest = await Question.findById(req.params.id);

  if (!quest) {
    return next(new AppError("No question found with that id!", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      question: quest,
    },
  });
});

exports.updateQuestion = catchAsync(async (req, res, next) => {
  const allowedFields = [
    "question",
    "options",
    "correctAnswer",
    "category",
    "difficulty",
  ];
  const filterBody = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      filterBody[field] = req.body[field];
    }
  });
  const updatedQuest = await Question.findById(req.params.id);

  if (!updatedQuest) {
    return next(new AppError("Question not found.", 404));
  }

  Object.assign(updatedQuest, filterBody);

  await updatedQuest.save();

  res.status(200).json({
    status: "success",
    data: {
      question: updatedQuest,
    },
  });
});

exports.deleteQuestion = catchAsync(async (req, res, next) => {
  const question = await Question.findByIdAndDelete(req.params.id);

  if (!question) {
    return next(new AppError("Question not found.", 404));
  }
  res.status(204).json({
    status: "success",
    data: null,
  });
});
