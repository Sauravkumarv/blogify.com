const User=require('../model/user')

const signUpcontroller =async(req,res)=>{
const {username,email,password}=req.body;

const newUser=await User.create({
  username,email,password
})

console.log(newUser)
return res.redirect('/signup')
}


const signIncontroller =async(req,res)=>{
  const {email,password}=req.body;
try {
  
 const token=await User.matchPasswordAndGenerateToken(email,password)

 return res.cookie('token',token).redirect('/')
} catch (error) {
  return res.render('signup',{error:"Incorrect email or password"})
}

}


module.exports={signUpcontroller,signIncontroller}