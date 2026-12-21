/* eslint-disable no-undef */
const UserAuth = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const UserSignUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const isEmailExist = await UserAuth.User.findOne({
      email: normalizedEmail,
    });
    if (isEmailExist) {
      return res.status(409).json({
        message: "Email is already exist!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 8);

    const signup = await UserAuth.User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Successfully Signup!",
      user: {
        id: signup._id,
        name: signup.name,
        email: signup.email,
        role: signup.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to Signup",
      error: error.message,
    });
  }
};

const UserSignIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email & Password are required" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await UserAuth.User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: "Your account is inactive",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
      maxAge: 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "SignIn Successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await UserAuth.User.findById(req.user.id).select("-password");

    if (!user.ok) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Failed to get user",
    });
  }
};

const UserLogout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV == "production" ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    message: "Logout Successfull",
  });
};
module.exports = { UserSignUp, UserSignIn, getMe, UserLogout };
