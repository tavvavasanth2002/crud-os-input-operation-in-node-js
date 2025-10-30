var express=require("express");
var app=express();
var body=require("body-parser");
app.use(body.json())
var p=require("./product");
var list=p.getProducts()
app.post("/add",(req,res)=>{
    var n=req.body;
    list.push(n);
    res.send(list);
})
port=4300
app.listen(port,()=>{
    console.log(`server running successfully http://localhost:${port}`)
})