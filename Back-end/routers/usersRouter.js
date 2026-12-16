//local moduels
const userController = require("../controller/userController");
const authController = require("../controller/authController");
const {
  signupLimiter,
  loginLimiter,
  passwordResetLimiter,
  passwordForgetLimiter,
} = require("../utils/rateLimit");
//3 part moduels
const express = require("express");

const router = express.Router();

//end point not restful api =>for users
router.post("/signup", signupLimiter, authController.signup);
router.post("/login", loginLimiter, authController.login);
router.post(
  "/forgetPassword",
  passwordForgetLimiter,
  authController.forgotPassword,
);
router.patch(
  "/reset-password/:token",
  passwordResetLimiter,
  authController.resetPassword,
);
router.get("/logout", authController.logout);

router.use(authController.protect);

//admin statistic

router.get("/me", userController.getMe, userController.getOneUser);
router.patch("/updateMyPassword", authController.updatePassword);
router.patch(
  "/updateMe",
  userController.UploadUserPhoto,
  // userController.resizingUserPhoto,
  userController.updateMe,
);
router.delete("/deleteMe", userController.deleteMe);

router.use(authController.restrictTo("admin"));
router
  .route("/")
  .get(userController.getAllUsers)
  .post(userController.createUser);

router
  .route("/:id")
  .get(userController.getOneUser)
  .patch(userController.updateUser)
  .delete(userController.deletedUser);

module.exports = router;
