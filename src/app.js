require("dotenv").config()
const express=require("express")
const app=express();
const authRoutes=require("../src/routes/auth.routes")
const postsRoutes=require("../src/routes/posts.routes")
const cookieParser=require("cookie-parser")

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRoutes)
app.use("/api/posts",postsRoutes)






module.exports=app