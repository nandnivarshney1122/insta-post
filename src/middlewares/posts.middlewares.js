
const jwt=require("jsonwebtoken")
async function postsmiddleware(req,res,next){
const token=req.cookies.token
if(!token){
    return res.status(401).json({
        message:"empty token"
    })
}  
try{
const decoded=jwt.verify(token,process.env.JWT_SECRET)

req.user=decoded
next()}
catch (error) {
    console.log("ACTUAL ERROR:", error);

    return res.status(500).json({
        message: error.message || "Something went wrong"
    });
}

}
module.exports=postsmiddleware