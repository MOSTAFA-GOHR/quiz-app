
//local modules
const resultController = require('../controller/resultController');
const authController = require('../controller/authController');
// third prat modules
const express = require('express');

const router = express.Router();

router.use(authController.protect);

router.get('/myResults',resultController.getMyResults);
router.get('/myResults/:id', resultController.getMyOneResult);


router.route('/')
  .get(authController.restrictTo('admin'),resultController.getAllResults)
  .post(resultController.createResults);

router.route('/:id')
  .get(authController.restrictTo('admin'),resultController.getResultById)
  .delete(authController.restrictTo('admin'),resultController.deleteResult);

module.exports = router;