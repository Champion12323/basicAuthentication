const User = require("../models/User");
const jwt = require("jsonwebtoken");

// 🔑 Generate JWT
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });
};

// 📝 Signup
exports.signup = async (req, res) => {
    console.log("BODY RECEIVED:", req.body);  // 👈 ADD THIS

  try {
    const { name, email, password } = req.body;

    const newUser = await User.create({
      name,
      email,
      password
    });

    const token = signToken(newUser._id);

    res.status(201).json({
      status: "success",
      token,
      data: {
        user: newUser
      }
    });

  } catch (err) {
    console.log("ERROR FULL:", err);  // 👈 ADD THIS
    res.status(400).json({
      status: "fail",
      message: err.message
    });
  }
};

// 🔐 Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check if user exists
    const user = await User.findOne({ email });

    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({
        status: "fail",
        message: "Incorrect email or password"
      });
    }

    // 2️⃣ Generate token
    const token = signToken(user._id);

    res.status(200).json({
      status: "success",
      token
    });

  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message
    });
  }
};