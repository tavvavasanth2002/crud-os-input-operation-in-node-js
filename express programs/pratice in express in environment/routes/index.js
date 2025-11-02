var express = require('express');
var router = express.Router();
var product=require("../models/product");
var mongoose=require("mongoose");
var wishlist=require("../models/wishlist")
var card=require("../models/cart")
/* GET home page. */
router.get("/hello",(req,res)=>{
  res.send("welocome to my world");
})
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get("/products",(req,res)=>{
  product.find()
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e));
})
router.post("/add",(req,res)=>{
  var newProduct=new product(req.body);
  newProduct.save()
  .then(()=>res.send("successfully product added"))
  .catch(()=>console.log(e));
})
router.delete("/delete/:pid",(req,res)=>{
  var pid=req.params.pid;
  console.log(pid);
  product.deleteOne({_id:pid})
  .then(()=>res.send("deleted successfully"))
  .catch((e)=>console.log(e));
})
router.post("/addMany",(req,res)=>{
  product.insertMany(req.body)
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e));
})
router.patch("/updateProperty/:pid",(req,res)=>{
  var pid=req.params.pid;
  console.log(pid);
  product.findOneAndUpdate({_id:pid},{...req.body})
  .then(()=>res.send("property updated successfully"))
  .catch((e)=>console.log(e))
})
router.get("/productId/:pid",(req,res)=>{
  var pid=req.params.pid;
  product.findOne({_id:pid})
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e));
})
router.put("/updateProduct/:pid",(req,res)=>{
  var pid=req.params.pid;
  product.findOneAndReplace({_id:pid},req.body)
  .then(()=>res.send("update product successfully"))
  .catch((e)=>console.log(e))
})
router.get("/productlessthan",(req,res)=>{
  var price=req.query.price;
  product.find({"productPrice":{$lt:price}})
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e));
})
router.get("/sortproducts",(req,res)=>{
  var orderby=req.query.orderby;
  var order=req.query.order
  console.log(orderby,order)
  var sortobj={[orderby]:order=="asc"?1:-1}
  product.find().sort(sortobj)
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e))
})
router.get("/pagination",(req,res)=>{
  var {page,limit}=req.query;
  console.log(page,limit);
  var skipnum=(page-1)*limit;
  product.find().skip(skipnum).limit(limit)
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e))
})

//wishlist crud



router.get("/wishlist",(req,res)=>{
  wishlist.find()
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e));
})
router.post("/addwishlist",(req,res)=>{
  var newWishlist=new wishlist(req.body);
  newWishlist.save()
  .then(()=>res.send("successfully product added"))
  .catch(()=>console.log(e));
})
router.delete("/deleteWishlist/:pid",(req,res)=>{
  var pid=req.params.pid;
  console.log(pid);
  wishlist.deleteOne({_id:pid})
  .then(()=>res.send("deleted successfully"))
  .catch((e)=>console.log(e));
})
router.post("/addManyWishlist",(req,res)=>{
  wishlist.insertMany(req.body)
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e));
})

router.get("/productIdWishlist/:pid",(req,res)=>{
  var pid=req.params.pid;
  wishlist.findOne({_id:pid})
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e));
})

//card crud operations

router.get("/cardProducts",(req,res)=>{
  card.find()
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e))
})
router.post("/addCard",(req,res)=>{
  var newProduct= new card(req.body);
  newProduct.save()
  .then(()=>res.send("ADD Successfully"))
  .catch((e)=>console.log(e));
})

//getproduct by id
router.get("/viewProduct/:pid",(req,res)=>{
  var pid=req.params.pid;
  console.log(pid)
  card.findOne({_id:pid})
  .then((data)=>res.send(data))
  .catch((e)=>console.log(e));
})
module.exports = router;
