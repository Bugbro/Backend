//import the os module
// const os = require("os");

// console.log(os.type());
// console.log(os.platform());
// console.log(os.arch());
// console.log(os.hostname());
// console.log(os.release());
// console.log(os.uptime());
// console.log(os.userInfo());
// console.log(os.totalmem());
// const ramMemory = os.freemem();
// console.log(ramMemory);
// console.log( ramMemory/(1024*1024));


// fs module
const fs = require("fs");

// fs.writeFileSync("test.txt", "Hello from node js"); //  return undefined on success.
// here do this with try catch block
// try {
//     fs.writeFileSync("file.txt", "This is written using try catch block");
//     console.log("File write succefully");
// } catch (error) {
//     console.log("Error while write file", error);
    
// }
// fs.writeFile("test.txt", "This is a Async file which takes a callback", (error, result)=>{
//     if(error){
//         console.log("Error while writing the file");
//     }else{
//         console.log("File write succesfully result here also undefined", result);
        
//     }
// } );

// const readfile = fs.readFileSync("test.txt", "utf-8");
// console.log(readfile);
const appendF= fs.appendFileSync("test.txt", "Data is ready");
console.log(appendF);




