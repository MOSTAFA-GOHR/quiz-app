const rateLimit = require('express-rate-limit');


const signupLimiter= rateLimit({
  windowMs:15*60*1000,
  limit: 5, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  message: {
    status: 'fail',
    message: 'Too many sign up attempts. Please try again later.'
  }
})
const loginLimiter= rateLimit({
  windowMs:15*60*1000,
  limit: 15, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  message: {
    status: 'fail',
    message: 'Too many login attempts. Please try again later.'
  }
})


const passwordResetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    status: 'fail',
    message: 'Too many password reset requests. Please try again later.'
  }
});
const passwordForgetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    status: 'fail',
    message: 'Too many password reset requests. Please try again later.'
  }
});


module.exports = {signupLimiter,loginLimiter,passwordResetLimiter,passwordForgetLimiter};