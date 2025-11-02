var mongoose=require("mongoose");
var productSchema=new mongoose.Schema({
    productName:String,
    productDescription:String,
    productPrice:Number,
    productImage:String,
    productCateogry:String,
})
var product=mongoose.model("products",productSchema);
module.exports=product;