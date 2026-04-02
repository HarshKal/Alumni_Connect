const express = require("express");
const router = express.Router();
const User = require("../models/user");

// Home page
router.get("/", (req, res) => {
  res.render("home");
});

// Login choice page
router.get("/login-choice", (req, res) => {
  res.render("loginChoice");
});

// Student login form
router.get("/login/student", (req, res) => {
  res.render("login", { role: "student" });
});

// Alumni login form
router.get("/login/alumni", (req, res) => {
  res.render("login", { role: "alumni" });
});

// Login form submit
router.post("/login", async (req, res) => {
  const { email, password, role } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.send("User not found");
  }

  if (user.password !== password) {
    return res.send("Incorrect password");
  }

  if (user.role !== role) {
    return res.send(`You are not registered as ${role}`);
  }

  res.send(`Welcome ${user.username}! You logged in as ${user.role}`);
});

module.exports = router;