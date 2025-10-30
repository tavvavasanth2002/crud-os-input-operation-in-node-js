var express=require("express")
var app=express()
var body=require("body-parser");
app.use(body.json())
var p=require("./product")
var list=p.getProducts()
app.get("/greaterthan/:price",(req,res)=>{
    var price=req.params.price;
    var obj=list.filter((i)=>i.price>price)
    res.send(obj);
})
app.get("/products",(req,res)=>{
    res.send(list);
})
app.get("/productType/:type",(req,res)=>{
    var type=req.params.type;
    var obj=list.filter((i)=>i.productName.includes(type));
    res.send(obj);
})
port=4300
app.listen(port,()=>{
    console.log(`server running successfully http:localhost:${port}`)
})