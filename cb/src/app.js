const express = require('express')
const app=express();
const port = 5000;
app.use(express.json());
const multer=require('multer')
const upload=multer({storage: multer.memoryStorage()})
const uploadFile=require("./services/storage.service")
const postModel=require("./models/post_model")
app.post('/create-post', upload.single("image"), async (req, res) => { 
    console.log(req.body); 
    console.log(req.file); 
 const result=await uploadFile(req.file.buffer);
 console.log(result);
 const post=await postModel.create({
image: result.url,
caption: req.body.caption
 })
return res.status(201).json({
    message: "post create successfully",
    post
})
  
}); 

module.exports = app