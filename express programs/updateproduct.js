var express=require("express")
var app=express()
var p=require("./product")
var list=p.getProducts()
var body=require("body-parser")
app.use(body.json())
app.get("/products",(req,res)=>{
    res.send(list);
})
app.put("/update/:pid",(req,res)=>{
    var pid=req.params.pid;
    var obj=req.body;
    var index=list.findIndex((i)=>i.productId==pid)
    
    list.splice(index,1,obj)
    res.send(list);
})
app.delete("/delete/:pid",(req,res)=>{
    var pid=req.params.pid;
    var obj=req.body;
    var index=list.findIndex((i)=>i.productId==pid)
    list.splice(index,1)
    res.send(list)
})
app.get("/product",(req,res)=>{
    res.send(list);
})
port=4300
app.listen(port,()=>{
    console.log(`server running successfully http://localhost:${port}`);
})