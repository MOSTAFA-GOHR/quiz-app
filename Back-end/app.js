//core module
const path = require("path");
//local module
const questionRouter = require("./routers/questionsRouter");
const usersRouter = require("./routers/usersRouter");
const resultRouter = require("./routers/resultsRouter");
const adminRouter = require("./routers/adminRouter");
const AppError = require("./utils/AppError");
const globalErrorHandel = require("./controller/errorController");
const connectDB = require("./utils/connectDB");
//3party module
const express = require("express");
const morgan = require("morgan");
const cookiesParser = require("cookie-parser");
const app = express();
app.set("trust proxy", 1);
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const mongoSanitize = require("@exortek/express-mongo-sanitize");
const hpp = require("hpp");
const cors = require("cors");
//middleware starts
//security http headers
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  }),
);
// morgan middlerware for request details
//cors
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://quiz-app-front-end-tau.vercel.app",
    ],
    credentials: true,
  }),
);
console.log(process.env.NODE_ENV);
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

//Static folder
app.use(express.static(path.join(__dirname, "public")));
//body parser
app.use(express.json({ limit: "10kb" }));
// cookies parser
app.use(cookiesParser());
//express-mongo-sanitize
app.use(mongoSanitize());

// rate limit for express
const limiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 60 minutes
  limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  standardHeaders: "draft-8", // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  message: {
    status: "fail",
    message: "Too many request from this Ip , please try again in an hour!.",
  },
});

app.use("/api", limiter);
app.use(
  hpp({
    whitelist: ["category"],
  }),
);
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});
// Api Routes
app.use("/api/v1/questions", questionRouter);
app.use("/api/v1/users", usersRouter);
app.use("/api/v1/results", resultRouter);
app.use("/api/v1/admins", adminRouter);

// all unvalid routes
app.all("/{*any}", (req, res, next) => {
  next(new AppError(`cannot find ${req.originalUrl} on this server!`, 404));
});

// global handling errors

app.use(globalErrorHandel);

module.exports = app;
