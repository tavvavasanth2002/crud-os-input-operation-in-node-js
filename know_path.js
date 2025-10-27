var p=require('path')
console.log(p.parse(__dirname))
console.log(p.parse(__filename))
console.log("see the difference");
console.log(""+p.parse(__dirname))
console.log(""+p.parse(__filename))