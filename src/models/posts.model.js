const mongoose=require("mongoose")
const postsSchema=new mongoose.Schema({
    image:{
        type:String,
        required:true,
        unique:true
    },
    caption:{
        type:String,
        required:true,
        unique:true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        
    }
})
const postModel = mongoose.model("Post", postsSchema);

module.exports = postModel;