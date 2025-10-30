let read=require("readline");
let fs=require("fs");
const { console } = require("inspector");

samp=fs.readFileSync('sample.txt',"utf-8")
const r1=read.createInterface({
    input:process.stdin,
    output:process.stdout
})
 r1.question("what is your n?", (str)=>{
    fs.writeFileSync("sample.txt",samp+str);
     try{
        let a=fs.readFileSync("sample.txt","utf-8");
        console.log(a);
    }
    catch(e){
        console.log(e)
    }
    r1.close()
})

