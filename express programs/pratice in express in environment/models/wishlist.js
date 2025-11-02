var mongoose=require("mongoose")
var wishlistSchema=new mongoose.Schema({
    productName:String,
    productDescription:String,
    productPrice:Number,
    productImage:String,
    productCategory:String
})
var wishlist=mongoose.model("wishlist",wishlistSchema)
module.exports=wishlist