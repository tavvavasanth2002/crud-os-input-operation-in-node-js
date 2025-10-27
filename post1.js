var http=require("http");
var p=require("./product");
var list=p.getProducts();
const server=http.createServer((req,res)=>{
    res.writeHead(200,{"Content-Type":"application/json"})
    if(req.method=="GET" && req.url=="/"){
        res.end(JSON.stringify({message:"welocome to my world"}));
    }
    else if (req.method == "POST" && req.url == "/add") {
    let obj = "";
    req.on('data', (chunk) => {
        obj += chunk;
    });
    req.on("end", () => {
            list.push(JSON.parse(obj));
            res.end("Products are successfully added");
        
    });
}
    else if(req.method=="GET" && req.url=="/products"){
        res.end(JSON.stringify(list))
    }
    else if(req.method=="POST" && req.url=="/delete"){
        let obj=""
        req.on("data",(chunk)=>{
            obj+=chunk;
        });
        req.on("end",()=>{
            let a=list.findIndex((i)=>{i.productId==obj})
            list.splice(a,1);
            res.end("delete successfully");
        });
    }
})
port=4300;
server.listen((port),()=>{
    console.log(`Running Successfully is http://localhost:${port}`);
})