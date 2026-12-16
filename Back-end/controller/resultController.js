//local modules
const Result = require("../models/resultModel");
const Question = require("../models/questionModel");
const catchAsync = require("../utils/catchAsync.js");
const AppError = require("../utils/AppError");
//third part
const mongoose = require("mongoose");

exports.getMyResults = catchAsync(async (req, res, next) => {
  const Results = await Result.find({ user: req.user.id });

  res.status(200).json({
    status: "success",
    results: Results.length,
    data: {
      results: Results,
    },
  });
});
exports.getMyOneResult = catchAsync(async (req, res, next) => {
  const myResult = await Result.findOne({
    user: req.user.id,
    _id: req.params.id,
  }).populate({
    path: "answers.question",
    select: "correctAnswer",
  });

  if (!myResult) {
    return next(new AppError("Result not found.", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      result: myResult,
    },
  });
});

exports.getAllResults = catchAsync(async (req, res, next) => {
  const results = await Result.find();

  res.status(200).json({
    status: "success",
    result: results.length,
    data: {
      results,
    },
  });
});

exports.createResults = catchAsync(async (req, res, next) => {
  // 1) Get submitted answers
  const { answers, startAt } = req.body;
  const userId = req.user.id;

  if (!Array.isArray(answers) || answers.length === 0) {
    return next(new AppError("No answer provide", 400));
  }

  for (let i = 0; i < answers.length; i++) {
    if (
      typeof answers[i] !== "object" ||
      answers[i] === null ||
      Array.isArray(answers[i])
    ) {
      return next(new AppError("Invalid answers data", 400));
    }
    if (
      !answers[i].question ||
      typeof answers[i].selectedAnswer !== "string" ||
      !answers[i].selectedAnswer.trim()
    ) {
      return next(new AppError("Invalid answers data", 400));
    }
    if (!mongoose.Types.ObjectId.isValid(answers[i].question)) {
      return next(new AppError("Invalid question ID.", 400));
    }
  }

  // 2) Fetch questions from database
  const questionIds = answers.map((el) => el.question);
  const uniqueIds = new Set(questionIds.map((id) => id.toString()));

  if (uniqueIds.size !== questionIds.length) {
    return next(new AppError("Duplicate questions are not allowed.", 400));
  }

  const questionDocs = await Question.find({ _id: { $in: questionIds } });

  const questionMap = new Map();
  questionDocs.forEach((q) => questionMap.set(q._id.toString(), q));

  const questions = questionIds.map((id) => questionMap.get(id.toString()));

  if (questions.some((question) => !question)) {
    return next(new AppError("One or more questions were not found.", 404));
  }

  //3) culculate the score and build answer
  let score = 0;
  let newAnswers = [];

  for (let i = 0; i < answers.length; i++) {
    const el = answers[i];
    const question = questions[i];

    // if (!question.options.includes(el.selectedAnswer)) {
    //   return next(new AppError("Invalid answer option.", 400));
    // }

    const isCorrect = question.correctAnswer === el.selectedAnswer;

    if (isCorrect) score++;

    newAnswers.push({
      question: question._id,
      questionText: question.question,
      selectedAnswer: el.selectedAnswer,
      isCorrectAnswer: isCorrect,
    });
  }

  //4) calculalte precentage

  const totalQuestions = questions.length;
  const percentage = Number(((score / totalQuestions) * 100).toFixed(2));

  //5)ceate the result model
  const result = await Result.create({
    user: userId,
    answers: newAnswers,
    totalQuestions,
    score,
    startAt,
    completedAt: Date.now(),
    percentage,
  });

  res.status(201).json({
    status: "success",
    data: {
      result,
    },
  });
});

exports.getResultById = catchAsync(async (req, res, next) => {
  const result = await Result.findById(req.params.id);

  if (!result) {
    return next(new AppError("There is no result with that id", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      result,
    },
  });
});

exports.deleteResult = catchAsync(async (req, res, next) => {
  const result = await Result.findByIdAndDelete(req.params.id);

  if (!result) {
    return next(new AppError("There is no result with that id", 404));
  }

  res.status(204).send();
});
