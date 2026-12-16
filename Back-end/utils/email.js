const nodemailer = require('nodemailer');

const sendEmail = async options =>{
  //1) create a transporter
  const transporter = nodemailer.createTransport({

    host:process.env.EMAIL_HOST,
    port:process.env.EMAIL_PORT,
    auth:{
      user:process.env.EMAIL_USERNAME,
      pass:process.env.EMAIL_PASSWORD
    }
  })
  await transporter.verify();
  console.log('Mailtrap SMTP is ready');
  //2)defin the email options
  const emailOptions ={
    from:"mostafa Gohr<quiz@app.io>",
    to:options.email,
    subject:options.subject,
    text:options.text,
    // html:
  }
  //3)actually send the email
  await transporter.sendMail(emailOptions);

}

module.exports = sendEmail;