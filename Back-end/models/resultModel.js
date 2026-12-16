const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  user:{
    type:mongoose.Schema.ObjectId,
    ref:'User',
    required:[true, 'Result must belong to user']
  },
  answers:{
    type:[{
    question:{
      type:mongoose.Schema.ObjectId,
      ref:'Question',
      required:true
    },
    questionText: {
      type: String,
      required: true,
      trim:true
    },
    selectedAnswer:{
      type:String,
      required:[true,'An answer must be provided for each question'],
      trim:true
    },
    isCorrectAnswer:{
      type:Boolean,
      required:true
    }
  }],
    validate:{
      validator: arr=>arr.length > 0,
      message: 'A result must contain at least one answer.'
    }
  },
  totalQuestions:{
    type:Number,
    required:true,
    min:1
  },
  score:{
    type:Number,
    required:true,
    min:0
  },
  startAt:Date,
  completedAt:Date,
  percentage:{
    type:Number,
    required:true,
    min:0,
    max:100
  }
},{
  timestamps: true,
  toJSON:{virtuals:true},
  toObject:{virtuals:true}
});


resultSchema.pre(/^find/,function(){
  this.populate({
    path:'user',
    select:'name email photo'
  })
});


const Result = mongoose.model("Result",resultSchema);

module.exports = Result;