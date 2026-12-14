
const jwt = require("jsonwebtoken");
require("dotenv").config();
const cloudinary = require("../config/cloudinary");


const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const transporter = require("../config/email");

const registerUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Generate verification token
    const verificationToken = crypto
      .randomBytes(32)
      .toString("hex");

    // Hash token before storing it
    const hashedToken = crypto
      .createHash("sha256")
      .update(verificationToken)
      .digest("hex");

    // Create user
    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
      isVerified: false,
      verificationToken: hashedToken,
      verificationTokenExpires: Date.now() + 15 * 60 * 1000,
    });

    // Verification link
    const verificationLink =
      `${process.env.CLIENT_URL}/auth/verify-email?token=${verificationToken}`;

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Verify Your Email",

      html: `
        <h2>Welcome ${userName}!</h2>

        <p>Please verify your email address.</p>

        <a href="${verificationLink}">
          Verify Email
        </a>

        <p>This link expires in 15 minutes.</p>
      `,
    });

    res.status(201).json({
      success: true,
      message: "Registration successful. Check your email to verify your account.",
    });

  }  catch (error) {
  console.error("REGISTER ERROR:", error);

  res.status(500).json({
    success: false,
    message: "Registration failed",
    error: error.message,
  });
}}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2. Find user
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!existingUser) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    if (!existingUser.isVerified) {
  return res.status(403).json({
    success: false,
    message: "Please verify your email before logging in.",
  });
}

    // 3. Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password
    );

    console.log("User found:", !!existingUser);
    console.log("Password valid:", isPasswordValid);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 4. Generate JWT
    const token = jwt.sign(
      { userId: existingUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    // 5. Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    });

    // 6. Response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: existingUser._id,
        userName: existingUser.userName,
        email: existingUser.email,
      },
    });

  }catch (error) {
  console.error("LOGIN ERROR:", error.stack);

  return res.status(500).json({
    success: false,
    message: error.message,
  });
}
};

//verify email
const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;

    if (!token) {
      return res.status(400).json({
        message: "Verification token is required",
      });
    }

    // Hash received token
    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    // Find user
    const user = await User.findOne({
      verificationToken: hashedToken,
      verificationTokenExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid or expired verification link",
      });
    }

    // Verify user
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Email verified successfully!",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const editProfile = async (req, res) => {
  try {
    const { userName } = req.body;

    let imageUrl;

    // Upload image if provided
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          
          {
            folder: "todo-app/profiles",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        ).end(req.file.buffer);
      });

      imageUrl = result.secure_url;
    }

    const updateData = {};

    if (userName) updateData.userName = userName;
    if (imageUrl) updateData.image = imageUrl;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
     console.log("uploading");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });

  } catch (error) {
  console.error("EDIT PROFILE ERROR:", error);

  return res.status(500).json({
    success: false,
    message: error.message,
  });
}
};

module.exports = { registerUser, loginUser, verifyEmail,editProfile };
