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

  // 🔥 VERY IMPORTANT
  req.session.user = user;

  // 🔥 REDIRECT (Permanent onboarding for now)
  if (role === "student") {
    return res.redirect("/student/onboarding");
  } else {
    return res.redirect("/alumni/dashboard");
  }
});

router.get("/student/dashboard", async (req, res) => {
  const user = req.session.user;

  if (!user) {
    return res.redirect("/login-choice");
  }

  if (user.role !== "student") {
    return res.send("Access denied");
  }

  // 🔥 fetch ONLY alumni
  const alumni = await User.find({ role: "alumni" });

  res.render("studentDashboard", { user, alumni });
});

// Alumni Dashboard
router.get("/alumni/dashboard", (req, res) => {
  const user = req.session.user;

  // check login
  if (!user) {
    return res.redirect("/login-choice");
  }

  // check role
  if (user.role !== "alumni") {
    return res.send("Access denied");
  }

  res.render("alumniDashboard", { user });
});

router.get("/alumni/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const alumni = await User.findById(id);

    if (!alumni) {
      return res.send("User not found");
    }

    res.render("alumniProfile", { alumni });

  } catch (err) {
    console.log(err);
    res.send("Error loading profile");
  }
});

router.get("/student/onboarding", (req, res) => {
  const user = req.session.user;
  if (!user || user.role !== "student") return res.redirect("/login/student");
  res.render("onboarding", { user });
});

router.post("/student/onboarding", async (req, res) => {
  const user = req.session.user;
  if (!user) return res.redirect("/login/student");

  try {
    const { branch, year, phoneNumber, careerPaths, skills, goals } = req.body;
    
    await User.findByIdAndUpdate(user._id, {
      interests: {
        branch,
        year,
        phoneNumber,
        careerPaths: Array.isArray(careerPaths) ? careerPaths : (careerPaths ? [careerPaths] : []),
        skills: Array.isArray(skills) ? skills : (skills ? [skills] : []),
        goals: Array.isArray(goals) ? goals : (goals ? [goals] : [])
      },
      isProfileComplete: true
    });

    // Update session user
    req.session.user.isProfileComplete = true;
    res.redirect("/student/dashboard");

  } catch (err) {
    console.error(err);
    res.send("Error saving profile");
  }
});

router.get("/student/profile", async (req, res) => {
  const user = req.session.user;
  if (!user) return res.redirect("/login/student");
  
  const currentUser = await User.findById(user._id);
  res.render("studentProfile", { user: currentUser });
});

router.post("/student/profile/update-bio", async (req, res) => {
  const user = req.session.user;
  if (!user) return res.status(401).send("Unauthorized");
  
  try {
    await User.findByIdAndUpdate(user._id, {
      "profile.bio": req.body.bio
    });
    res.redirect("/student/profile");
  } catch (err) {
    console.error(err);
    res.send("Error updating bio");
  }
});

router.post("/student/profile/add-skill", async (req, res) => {
  const user = req.session.user;
  if (!user) return res.status(401).send("Unauthorized");
  
  try {
    await User.findByIdAndUpdate(user._id, {
      $push: { "profile.skills": req.body.skill }
    });
    res.redirect("/student/profile");
  } catch (err) {
    console.error(err);
    res.send("Error adding skill");
  }
});

router.post("/student/profile/update-header", async (req, res) => {
  const user = req.session.user;
  if (!user) return res.status(401).send("Unauthorized");
  
  try {
    const { username, headline, location } = req.body;
    const updatedUser = await User.findByIdAndUpdate(user._id, {
      username,
      "interests.headline": headline,
      "interests.location": location
    }, { new: true });
    
    req.session.user = updatedUser;
    res.redirect("/student/profile");
  } catch (err) {
    console.error(err);
    res.send("Error updating intro");
  }
});

router.post("/student/profile/add-post", async (req, res) => {
  const user = req.session.user;
  if (!user) return res.status(401).send("Unauthorized");
  
  try {
    const { image, caption, description } = req.body;
    const updatedUser = await User.findByIdAndUpdate(user._id, {
      $push: { "profile.posts": { image, caption, description } }
    }, { new: true });
    
    req.session.user = updatedUser;
    res.redirect("/student/profile");
  } catch (err) {
    console.error(err);
    res.send("Error adding post");
  }
});

router.get("/notifications", (req, res) => {
  const user = req.session.user;
  if (!user) return res.redirect("/login-choice");
  res.render("notifications", { user });
});

module.exports = router;