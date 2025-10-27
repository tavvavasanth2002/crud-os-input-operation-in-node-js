var http=require("http")

const server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/html"})
    if(req.method=="GET" && req.url=="/hello"){
        res.end("Hello world");
    }
    else if(req.method=="GET" && req.url=="/products"){
        res.end("products are soon");
    }
})
var port=4300;
server.listen(port,()=>{
    console.log(`server running is: http://localhost:${port}`);
})
