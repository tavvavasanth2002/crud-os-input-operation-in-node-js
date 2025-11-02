var mongoose=require("mongoose")
var cardSchema=new mongoose.Schema({
    productName:String,
    productDescription:String,
    productPrice:Number,
    productImage:String,
    productCategory:String
})
var card=mongoose.model("card",cardSchema)
module.exports=card