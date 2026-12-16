const express = require('express');

const questionControllers =require('../controller/questionController');
const authController = require('../controller/authController')
const router = express.Router();

router.param('id',(req,res,next,val)=>{
  console.log(`this is the id of question : ${val}`);
  next()
})
router.use(authController.protect);

router.route('/')
  .get(questionControllers.getAllQuestions)
  .post(authController.restrictTo('admin'),questionControllers.createQuestion);


router.route('/:id')
  .get(questionControllers.getOneQuestion)
  .patch(authController.restrictTo("admin"),questionControllers.updateQuestion)
  .delete(authController.restrictTo("admin"),questionControllers.deleteQuestion);



module.exports= router;