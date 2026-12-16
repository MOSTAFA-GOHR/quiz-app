//local modules
const Question = require("../models/questionModel");
const Result = require("../models/resultModel");
const User = require("../models/userModel");
const catchAsync = require("../utils/catchAsync");

exports.getAdminDashboard = catchAsync(async (req, res, next) => {
  const [users, questions, results, average] = await Promise.all([
    User.countDocuments(),
    Question.countDocuments(),
    Result.countDocuments(),
    Result.aggregate([
      {
        $group: {
          _id: null,
          averageScore: { $avg: "$percentage" },
        },
      },
    ]),
  ]);

  res.status(200).json({
    status: "success",
    data: {
      users,
      questions,
      results,
      average,
    },
  });
});

exports.getActivity = catchAsync(async (req, res, next) => {
  const year = req.params.year * 1;
  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  const stats = await Result.aggregate([
    {
      $match: {
        completedAt: {
          $gte: new Date(`${year}-1-1`),
          $lt: new Date(`${year + 1}-1-1`),
        },
      },
    },
    {
      $group: {
        _id: { $month: "$completedAt" },
        total: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const monthsTotal = months.map((el) => {
    const montOb = stats.find((value) => value._id === el);

    return {
      months: el,
      total: montOb?.total || 0,
    };
  });

  res.status(200).json({
    status: "success",
    data: {
      statistics: monthsTotal,
    },
  });
});
