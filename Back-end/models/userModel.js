const crypto = require("crypto");
const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "User Must have name."],
    trim: true,
  },
  email: {
    type: String,
    unique: true,
    required: [true, "User must have email to registing."],
    lowercase: true,
    validate: {
      validator: validator.isEmail,
      message: "Please provide a valid email",
    },
  },
  photo: {
    type: String,
    default: "default.jpg",
  },
  password: {
    type: String,
    required: [true, "Please provide a password."],
    minlength: [8, "Password must be at least 8 characters long."],
    maxlength: [15, "Password cannot exceed 15 characters."],
    select: false,
  },
  passwordConfirm: {
    type: String,
    required: [true, "Please Confirm your password."],
    validate: {
      validator: function (el) {
        return this.password === el;
      },
      message: "passwordConfirm must match password.",
    },
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  active: {
    type: Boolean,
    default: true,
  },
  passwordChangeAt: Date,
  passwordResetToken: {
    type: String,
    select: false,
  },
  passwordResetExpire: {
    type: Date,
    select: false,
  },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 12);

  this.passwordConfirm = undefined;
});

userSchema.pre("save", function () {
  if (!this.isModified("password") || this.isNew) return;

  this.passwordChangeAt = Date.now() - 1000;
});

userSchema.pre(/^find/, function () {
  //this points to the current query

  this.find({ active: true });
});

userSchema.methods.correctPassword = async function (
  condidatePassword,
  userPassword,
) {
  return await bcrypt.compare(condidatePassword, userPassword);
};

userSchema.methods.changePasswordAfter = function (jwtTimestamp) {
  if (this.passwordChangeAt) {
    const changedTimestamp = parseInt(
      this.passwordChangeAt.getTime() / 1000,
      10,
    );

    return jwtTimestamp < changedTimestamp;
  }
  return false;
};

userSchema.methods.createPasswordResetToken = function () {
  // Generate a random token to send to the user
  const resetToken = crypto.randomBytes(32).toString("hex");
  // Store only the hashed token in MongoDB
  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  // Token expires in 10 minutes
  this.passwordResetExpire = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

const User = mongoose.model("User", userSchema);

module.exports = User;
