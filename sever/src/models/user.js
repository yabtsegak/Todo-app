const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: "",
  },
   isVerified: {
    type: Boolean,
    default: false,
  },

  verificationToken: String,

  verificationTokenExpires: Date,
});

module.exports = mongoose.model("User", userSchema);