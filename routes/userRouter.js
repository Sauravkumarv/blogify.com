const express = require("express");
const { signUpcontroller,signIncontroller } = require("../controller/userController");

const router = express.Router();

router.get("/signin", (req, res) => {
  res.render("signIn");
});
router.get("/signup", (req, res) => {
  res.render("signUp");
});

router.get("/", (req, res) => {
  res.render("home");
});

router.post("/signin", signIncontroller);

router.post('/signup',signUpcontroller)

module.exports = router;
