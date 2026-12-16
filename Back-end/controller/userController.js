//local modules
const User = require("../models/userModel");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
// three part
const multer = require("multer");
// const sharp = require("sharp");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/img/users");
  },
  filename: (req, file, cb) => {
    const extention = file.mimetype.split("/")[1];
    cb(null, `user-${req.user.id}-${Date.now()}.${extention}`);
  },
});
// const storage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new AppError("Not An image, please upload only image.", 400), false);
  }
};

const upload = multer({
  storage,
  fileFilter: multerFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// exports.resizingUserPhoto = (req, res, next) => {
//   if (!req.file) return next();
//   const extention = req.file.mimetype.split("/")[1];
//   req.file.filename = `user-${req.user.id}-${Date.now()}.${extention}`;
//   sharp(req.file.buffer)
//     .resize(500, 500)
//     .toFormat("jpeg")
//     .jpeg({ quality: 90 })
//     .toFile(`public/img/users.${req.file.filename}`);
// };

exports.UploadUserPhoto = upload.single("photo");

const filterObj = (body, ...allowedFeilds) => {
  const newObj = {};
  Object.keys(body).forEach((el) => {
    if (allowedFeilds.includes(el)) {
      newObj[el] = body[el];
    }
  });
  return newObj;
};

// it for logging user only (not include password)
exports.updateMe = catchAsync(async (req, res, next) => {
  //1) create error if the user posts password date.

  if ("password" in req.body || "passwordConfirm" in req.body) {
    return next(
      new AppError(
        "This route is not for password update. please user udpateMyPassoerd route.",
        400,
      ),
    );
  }

  //2)udated user document
  const filterBody = filterObj(req.body, "name", "email");

  if (req.file) filterBody.photo = req.file.filename;

  const user = await User.findByIdAndUpdate(req.user.id, filterBody, {
    returnDocument: "after",
    runValidators: true,
  });

  if (!user) {
    return next(new AppError("User not found.", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

//delete current user
exports.deleteMe = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { active: false },
    { new: true, runValidators: true },
  );

  if (!user) {
    return next(new AppError("User not found.", 404));
  }

  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  res.status(204).send();
});

exports.getAllUsers = catchAsync(async (req, res, next) => {
  const users = await User.find();

  res.status(200).json({
    status: "success",
    result: users.length,
    data: {
      users,
    },
  });
});

exports.createUser = catchAsync(async (req, res, next) => {
  const newUser = await User.create({
    name: req.body.name,
    email: req.body.email,
    photo: req.body.photo,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
  });

  newUser.password = undefined;
  newUser.passwordConfirm = undefined;

  res.status(201).json({
    status: "success",
    data: {
      user: newUser,
    },
  });
});

exports.getMe = catchAsync(async (req, res, next) => {
  req.params.id = req.user.id;
  next();
});

exports.getOneUser = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new AppError("There is not user with that id.", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      user,
    },
  });
});

exports.updateUser = catchAsync(async (req, res, next) => {
  const filterBody = filterObj(
    req.body,
    "name",
    "role",
    "email",
    "active",
    "photo",
  );

  const updatedUser = await User.findByIdAndUpdate(req.params.id, filterBody, {
    new: true,
    runValidators: true,
  });

  if (!updatedUser) {
    return next(new AppError("No user found with that ID.", 404));
  }

  res.status(200).json({
    status: "success",
    data: {
      user: updatedUser,
    },
  });
});

exports.deletedUser = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return next(new AppError("No user found with that ID.", 404));
  }
  res.status(204).send();
});
