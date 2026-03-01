const express = require("express");
const authController = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);

// 🔒 Protected Route Example
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    status: "success",
    user: req.user
  });
});

module.exports = router;