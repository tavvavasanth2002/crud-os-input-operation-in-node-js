var express=require("express")
var app=express()
var p=require("./product")
var list=p.getProducts()
console.log(list);
app.get("/products",(req,res)=>{
    res.send(list);
})
port=4300;
app.listen(port,()=>{
    console.log(`server running successfully is http://localhost:${port}`)
})