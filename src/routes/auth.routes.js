const express=require("express")
const routes=express.Router()
const {authControllerRegister,authControllerLogin}=require("../controller/auth.controller")

routes.post("/register",authControllerRegister)
routes.post("/login",authControllerLogin)


module.exports=routes