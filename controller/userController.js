const User=require('../model/user')

const signIncontroller=async(req,res)=>{
const {username,email,password}=req.body;

const newUser=await User.create({
  username,email,password
})

console.log(newUser)
return res.redirect('/signup')
}


const signUpcontroller=async(req,res)=>{
  const {email,password}=req.body;

 const user=await User.matchPassword(email,password)
 console.log("User",user)
res.redirect('/')

}


module.exports={signUpcontroller,signIncontroller}