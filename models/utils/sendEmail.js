import nodemailer from "nodemailer";

const sendEmil = async (options) => {
  // create transportner
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  // define email options
  const mailOptions = {
    from: `${process.env.EMAIL_FROM}`,
    to: options.email,
    subject: options.subject,
    html: options.message
  };

  // send email
  const info = await transporter.sendMail(mailOptions);
  console.log(`Message sent: %s`, info.messageId);
}

export default sendEmil;

