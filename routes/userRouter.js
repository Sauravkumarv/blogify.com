const express = require("express");
const { signUpcontroller,signIncontroller } = require("../controller/userController");
const Blog = require("../model/blog");

const router = express.Router();

router.get("/signin", (req, res) => {
  res.render("signIn");
});
router.get("/signup", (req, res) => {
  res.render("signUp");
});

router.get("/", async(req, res) => {
const allBlogs=await Blog.find({})

  res.render("home",{
    user:req.user,
    blogs:allBlogs,
  });
});

router.get('/logout',(req,res)=>{
  res.clearCookie("token").redirect('/')
})

router.post("/signin", signIncontroller);

router.post('/signup',signUpcontroller)

module.exports = router;
