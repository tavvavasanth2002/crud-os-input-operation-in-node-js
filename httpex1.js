var http=require("http")
var p=require("./product");
var list=p.getProducts()
const server=http.createServer((req,res)=>{
    res.writeHead(200,{"Content-type":"application/json"});
    if(req.method=="GET" && req.url=="/values"){
        res.end("welcome to my world");
    }
    else if(req.method=="GET" && req.url=="/products"){
        res.end(JSON.stringify(list));
    }
})
var port=4300;
server.listen(port,()=>{
    console.log(`server running successfully http://localhost:${port}`);
}
)