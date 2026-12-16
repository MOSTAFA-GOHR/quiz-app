const AppError = require("../utils/AppError")

const sendErrorDev = (err,res)=>{
  res.status(err.statusCode).json({
      status:err.status,
      message:err.message,
      stack:err.stack,
      error:err
    })
}

const sendErrorPro = (err,res)=>{
  res.status(err.statusCode).json({
      status:err.status,
      message:err.message
    })
}

const handleCastErrorDB= (err)=>{
  const message = `Invalid ${err.path} : ${err.value}`;
  return new AppError(message,400);
}


const handleDublicateFieldDB = err =>{
  const value = Object.values(err.keyValue)[0];
  const message = `Duplicate field value :${value} ,please use another value .`;

  return new AppError(message,400)
}

const handleValidationErrorDB =(err)=>{
  const errors = Object.values(err.errors).map(el => el.message);
	const message = `Invalid input data . ${errors.join(". ")}`;
	return new AppError(message, 400);
}

const handleJwtError = ()=>{
  return new AppError("Invalid token, please login  again.",401);
}

const handleExpiredJwt = () =>{
  return new AppError('Your token has been expired, please log in again',401);
}

module.exports=globalErrorHandel =(err,req,res,next)=>{
  console.log(err.stack);
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if(process.env.NODE_ENV === 'development'){
    sendErrorDev(err,res);
  }else if(process.env.NODE_ENV === "production"){
    let error =err;
    if (err.name === 'CastError') error = handleCastErrorDB(err);
    if(err.code === 11000)  error = handleDublicateFieldDB(err);
    if (err.name === 'ValidationError') error = handleValidationErrorDB(err);

    if (err.name === 'JsonWebTokenError') {
      error = handleJwtError(err);
    } else if(err.name === 'TokenExpiredError') {
      error =handleExpiredJwt(err);
    }

    if(error.isOperational){
    sendErrorPro(error,res);
    }else{
      // programming errors
      res.status(500).json({
        status:'error',
        message:'Somthing went very wrong!'
      })
    }


  }else{
    console.error('Error',err)
  }


}