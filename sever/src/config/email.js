
const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Test email connection
transporter.verify((error, success) => {
  if (error) {
    console.log("EMAIL CONFIG ERROR:", error);
  } else {
    console.log("Email server is ready");
  }
});

module.exports = transporter;