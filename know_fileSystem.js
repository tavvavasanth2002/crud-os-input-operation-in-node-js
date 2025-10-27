var fs=require("fs");
console.log(fs.readdirSync("./"))
var vas="vasanth is a good boy. he has joined as fsd-11 student";
fs.writeFileSync("sample.txt",vas);
console.log("written");
try{
    let data=fs.readFileSync("sample.txt","utf-8");
    console.log(data);
}
catch(e){
    console.log(e)
}
