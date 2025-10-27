var http=require("http");
var p=require("./product");
const { json } = require("stream/consumers");
var list=p.getProducts()

var server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"application/json"})
    if(req.method=="PUT" && req.url.startsWith("/update/")){
        var pid=req.url.split("/")[2];
        let obj="";
        var index=0
        req.on("data",(chunk)=>{
            obj+=chunk;
            console.log(obj);
        })
        req.on("end",()=>{
            let b=JSON.parse(obj);
            index=list.findIndex((i)=>i.productId==pid)
            console.log(index)
            if(index!=-1){
                list.splice(index,1,b);
                
                res.end(JSON.stringify(list));
            }
            else{
                res.end("no product")
            }
        })
    }
    else if(req.method=="GET" && req.url.startsWith("/greaterthan/")){
        console.log("greater than ")
        let price=req.url.split("/")[2]
        let obj=list.filter((i)=>i.price>price);
        res.end(JSON.stringify(obj));
    }
    else if(req.method=="GET" && req.url.startsWith("/producttype/")){
        let name=req.url.split("/")[2]
        let obj=list.filter((i)=>i.productName.includes(name));
        res.end(JSON.stringify(obj));
    }
    else if(req.method=="GET" && req.url=="/products"){
        res.end(JSON.stringify(list))
    }
})
port=4300;
server.listen(port,()=>{
    console.log(`Running Successfully is http://localhost:${port}`);
})