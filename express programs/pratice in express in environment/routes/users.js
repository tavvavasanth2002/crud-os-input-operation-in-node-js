var express = require('express');
var router = express.Router();
var users=require("../models/user")
var mongoose=require("mongoose")
var bcrypt=require("bcryptjs")
/* GET users listing. */
var jwt=require("jsonwebtoken")
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});
router.post("/register",(req,res)=>{
  users.findOne({"userName":req.body.userName})
  .then(async (data)=>{
    if(data)
    {
      res.send({"message":"username is already exist"});
    }
    else{
      var newuser=new users({
        userName:req.body.userName,
        password :await bcrypt.hash(req.body.password,5),
        email:req.body.email,

        phone:req.body.phone
      })
      newuser.save()
    .then(()=>res.send({"message":"successfully registred"}))
    .catch(()=>res.send({"message":"user data has error"}))
    }
    
  })
  .catch((e)=>console.log(e));
})
router.post("/login",(req,res)=>{
  users.findOne({"userName":req.body.userName})
  .then(async (data)=>{
    if(data){
      if(await bcrypt.compare(req.body.password,data.password)){
        var token=await jwt.sign({userId:data._id},"12345",{expiresIn:"10m"})
        res.send({"message":"login success",token})
      }
      else{
        res.send({"message":"password is wrong"})
      }
    }
    else{
      res.send({"message":"username is not exist"})
    }
  })
  .catch((e)=>console.log(e));
})

module.exports = router;
