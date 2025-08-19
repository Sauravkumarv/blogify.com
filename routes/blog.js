const express = require("express");
const blogrouter = express.Router();
const multer = require("multer");
const path = require("path");
const Blog = require("../model/blog");
const Comment=require('../model/comment')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve("./public/uploads"));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName);
  },
});
const upload = multer({ storage: storage });


blogrouter.get("/addblog", (req, res) => {
  return res.render("addBlog", { user: req.user });
});

blogrouter.get('/:id',async(req,res)=>{

  if (req.params.id === "favicon.ico") {
    return res.status(204).end(); // no content
  }

const blog=await Blog.findById(req.params.id).populate("createdBy")

const comment=await Comment.find({blogId:req.params.id}).populate('createdBy')

console.log("Logged in user:", req.user);
return res.render('blog',{
  user:req.user,
  blog,
  comment,
})
})

blogrouter.post('/comment/:id',async(req,res)=>{
  const comment=await Comment.create({
    content:req.body.content,
    blogId:req.params.id,
    createdBy:req.user._id,


  })
  return res.redirect(`/${req.params.id}`)


})



blogrouter.post(
  "/addblog",
  upload.single("coverImageURL"),
  async (req, res) => {
    const { title, body } = req.body;

    const blog = await Blog.create({
      title,
      body,
      createdBy: req.user._id,
      coverImageURL: `/uploads/${req.file.filename}`,
    });
    return res.redirect(`/${blog._id}`);
  }
);

module.exports = blogrouter;
