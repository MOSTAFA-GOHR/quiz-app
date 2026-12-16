const Question = require('../models/questionModel');

class ApiFeatures {
  constructor(query,queryString){
    this.query = query
    this.queryString = queryString
  }
  filter(){
    const queryObj = {...this.queryString};
    const excludedFields= ['page','sort','fields','limit'];

    excludedFields.forEach(el=>{
      delete queryObj[el];
    });

    this.query=this.query.find(queryObj);
    return this;
  }

  sort(){
      if(this.queryString.sort){
        const sortBy =this.queryString.sort.split(',').join(' ');
        this.query= this.query.sort(sortBy)
      }else{
        this.query = this.query.sort('-createAt');
      }
      return this;
  }

  limitFields(){
    if(this.queryString.fields){
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    }else{
      this.query = this.query.select('-__v')
    }
    return this;
  }

  async pagination(){
    const page =Number.parseInt(this.queryString.page * 1 ,10)|| 1;
    const limit =Number.parseInt(this.queryString.limit * 1 ,10)|| 20;

    const skip = (page - 1)*limit;

    if(this.queryString.page){
      const numQuestions =  await Question.countDocuments();
      if(skip >= numQuestions){
        throw new Error ('this page does not exist!')
      }
    }
    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

module.exports = ApiFeatures;