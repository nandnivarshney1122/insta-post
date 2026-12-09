const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/posts.middlewares");


const createPostController = require("../controller/posts.controller");
const multer=require("multer")
const storage=multer.memoryStorage()
const upload=multer({
    storage:storage
})
module.exports=upload;

router.post(
    "/create",
    authMiddleware,
    upload.single("image"),
    createPostController
);

module.exports = router;