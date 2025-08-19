const jwt=require('jsonwebtoken')
const dotenv=require('dotenv')

dotenv.config();

const secret=process.env.SECRET_KEY;

const createTokenForUser=(user)=>{
const payload={
  _id:user._id,
  email:user.email,
  profileImageURL:user.profileImageURL,
  role:user.role,
  username:user.username,
}

const token=jwt.sign(payload,secret)
return token;

}

const validateToken=(token)=>{
  const payload=jwt.verify(token,secret)
  return payload;
}

module.exports={createTokenForUser,validateToken}