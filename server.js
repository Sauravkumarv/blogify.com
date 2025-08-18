const express = require('express')
const db = require('./config/db')
const dotenv = require('dotenv')
const path = require('path')
const router = require('./routes/userRouter')
const cookieParser = require('cookie-parser')
const { checkAuthenticationCookie } = require('./middleware/authentication')
const blogrouter = require('./routes/blog')

dotenv.config();
const app = express();
db();

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'))

// Static middleware FIRST
app.use(express.static(path.resolve("./public")))
app.use(express.urlencoded({extended: false})) // Fixed: lowercase 'extended'
app.use(cookieParser());
app.use(checkAuthenticationCookie("token"))

app.use('/', router)
app.use('/', blogrouter)

const port = process.env.PORT || 5500;

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`)
})