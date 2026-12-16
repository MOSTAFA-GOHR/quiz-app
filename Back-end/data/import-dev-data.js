const fs = require('fs')
const Question = require('../models/questionModel');
const path = require('path');
const dotenv =require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', 'config.env') });
const mongoose = require('mongoose');

const questionsData = JSON.parse(fs.readFileSync(path.join(__dirname,'..','data','questions.json'),'utf-8'));

const importData = async()=>{
  try{
    await Question.create(questionsData);
    console.log('data successfuly loaded');
    process.exit(0);
  }catch(error){
    console.log(error)
    process.exit(1)
  }
}

const deleteData = async()=>{
  try{
    await Question.deleteMany();
    console.log('data has been deleted successfuly')
    process.exit(0)
  }catch(error){
    console.log(error)
    process.exit(1)
  }
}

console.log(process.argv);
const DB = process.env.DATABASE.replace('<DB_PASSWORD>',process.env.DATABASE_PASSWORD);

mongoose.connect(DB)
  .then(() => {
    console.log('DB connection successful!');

    if (process.argv[2] === '--import') {
      importData();
    } else if (process.argv[2] === '--delete') {
      deleteData();
    } else {
      console.log('Please specify an option: --import or --delete');
      process.exit(0);
    }
  })
  .catch((err) => {
    console.error('DB connection failed:', err);
    process.exit(1);
  });