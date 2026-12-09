const uploadImage=require("../services/storage.service")
const imageCaption=require("../services/ai.service")

const postModel=require("../models/posts.model")
async function postsController(req,res){
 
    if(!req.file){
        return res.status(400).json({
            message:"required image"
        })
    }
      const file = req.file.buffer;
   const userId = req.user.id;
    const imageUrl=await uploadImage(file)
    const caption=await imageCaption(imageUrl)
    const posts=await postModel.create({
image:imageUrl,
caption:caption,
user:userId
    })

}

module.exports=postsController