var mongoose=require("mongoose");
var userSchema=mongoose.Schema({
    userName:String,
    password:String,
    email:String,
    phone:String,

})
var user=mongoose.model("user",userSchema);
module.exports=user;