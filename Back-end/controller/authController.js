//core moduels
const { promisify } = require("util");
const crypto = require("crypto");
//local medules
const User = require("../models/userModel");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");
const sendEmail = require("../utils/email");
// third part modules
const jwt = require("jsonwebtoken");

//handlers
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const createAndSendToken = (user, res, statusCode) => {
  const token = signToken(user.id);
  const options = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIES_EXPIRES_IN * 24 * 60 * 60 * 1000,
    ),
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  };
  res.cookie("jwt", token, options);

  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      user,
    },
  });
};

exports.signup = catchAsync(async (req, res, next) => {
  const newUser = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
    photo: req.body.photo,
  });

  newUser.password = undefined;

  createAndSendToken(newUser, res, 201);
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  //1) check if email and password exist
  if (!email || !password) {
    return next(new AppError("Please, provide email and password.", 400));
  }
  //2)check if user exists in our database && password is correct
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError("Incorect email or password!", 401));
  }

  //2) creat token

  user.password = undefined;
  createAndSendToken(user, res, 200);
});

exports.protect = catchAsync(async (req, res, next) => {
  //1)getting token and check of it is there
  let token = "";
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return next(
      new AppError("You are not logged in!, please log in to get access", 401),
    );
  }
  //2) verifacation token
  const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

  // 3) check if user stil exists
  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    return next(
      new AppError(
        "The user belonging to this token does no longer exist",
        401,
      ),
    );
  }

  // 4. Reject deactivated accounts
  if (!currentUser.active) {
    return next(new AppError("This account is no longer active.", 401));
  }

  //5) check if user Change password after the token was issued
  if (currentUser.changePasswordAfter(decoded.iat)) {
    return next(
      new AppError("User recently changed password!, please login again.", 401),
    );
  }
  req.user = currentUser;
  next();
});

exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("You do not have premission to perform this action", 403),
      );
    }
    next();
  };
};

exports.forgotPassword = catchAsync(async (req, res, next) => {
  //1) get user based on posted email
  const user = await User.findOne({ email: req.body.email }).select(
    "+passwordResetToken +passwordResetExpire",
  );
  if (!user) {
    return next(new AppError("There is no user with email address", 404));
  }
  //2)generate the random reset token
  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  //3)send it to user's email
  const url = `${req.protocol}://${req.get("host")}/api/v1/users/reset-password/${resetToken}`;
  const message = `Forget your password?. submit a patch request with your new password and passwordConfirm to:${url}
  
  if you do not forget your password please ignore this email.`;
  try {
    await sendEmail({
      email: user.email,
      subject: "your password resetToken (Valid for 10 min)",
      text: message,
    });
    res.status(200).json({
      status: "success",
      message: "token sent to email",
    });
  } catch (err) {
    user.passwordResetToken = undefined;
    user.passwordResetExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return next(
      new AppError(
        "There was an error sending the email try again leter!",
        500,
      ),
    );
  }
});

exports.resetPassword = catchAsync(async (req, res, next) => {
  //1)get user based on the token(as crypto and it is expire)
  const hashedToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpire: { $gt: Date.now() },
  }).select("+passwordResetToken +passwordResetExpire");

  if (!user) {
    return next(new AppError("Token is invalid or has expired .", 400));
  }

  //2) if the token has not expired, and there is  user, set the new password.
  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;
  user.passwordResetToken = undefined;
  user.passwordResetExpire = undefined;

  //3)Update changePasswordAt property in schema.
  await user.save();

  user.password = undefined;
  user.passwordConfirm = undefined;

  //4)sending data
  createAndSendToken(user, res, 200);
});

exports.updatePassword = catchAsync(async (req, res, next) => {
  //1) get user form collection by the current user id
  const user = await User.findById(req.user.id).select("+password");

  //2)check if the user posted current password is correct
  if (!(await user.correctPassword(req.body.currentPassword, user.password))) {
    return next(new AppError("Your current password is wrong", 401));
  }

  //3) if so, update password

  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;

  await user.save({ validateBeforeSave: true });

  //4) send token

  user.password = undefined;
  user.passwordConfirm = undefined;

  createAndSendToken(user, res, 200);
});

exports.logout = (req, res) => {
  res.cookie("jwt", "logout", {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  });

  res.status(200).json({
    status: "success",
    message: "Logged out successfully",
  });
};
