let read=require("readline");
    let fs=require("fs");

samp=fs.readFileSync('sample.txt')
const r1=read.createInterface({
    input:process.stdin,
    output:process.stdout
})
 r1.question("what is your n?",async (str)=>{
    await fs.writeFileSync("sample.txt",str);
     try{
        let a=fs.readFileSync("sample.txt","utf-8");
        console.log(a);
    }
    catch(e){
        console.log(e)
    }
})

