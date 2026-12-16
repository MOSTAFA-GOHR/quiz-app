const authController = require("../controller/authController");
const adminController = require("../controller/adminController");
const express = require("express");

const router = express.Router();

router.use(authController.protect);
router.use(authController.restrictTo("admin"));

router.get("/admin-dashboard", adminController.getAdminDashboard);

router.get("/admin-activity/:year", adminController.getActivity);

module.exports = router;
