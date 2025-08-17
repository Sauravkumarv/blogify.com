const express=require('express')
const db=require('./config/db')
const dotenv=require('dotenv')
const path=require('path')

const router=require('./routes/userRouter')

dotenv.config();
const app=express();
db();

app.set('view engine','ejs');
app.set('views',path.resolve('./views'))

app.use(express.urlencoded({Extended:false}))


app.use('/',router)


const port=process.env.PORT || 5500;

app.listen(port,()=>{
  console.log(`server is running on http://localhost:${port}`)
})