var os=require('os');

console.log("type of os is"+os.type())
console.log("total memory of "+os.totalmem()/1024/1024/1024+"gb")
console.log("total free memory:"+os.freemem()/1024/1024/1024+"gb")
console.log("host name"+os.hostname);