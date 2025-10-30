var express=require("express");
var app=express()
app.get("/",(req,res)=>{
    res.end("enter the program")
})
port=4300;
app.listen(port,()=>{
    console.log(`server running successfully is http://localhost:${port}`)
})