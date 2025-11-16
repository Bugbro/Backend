const http = require('http');
const fs = require('fs');
const PORT = process.env.PORT || 3000;

const myServer  = http.createServer((req, res)=>{
    console.log(`Requested url is: ${req.url} and method is: ${req.method}`);
    if(req.url === '/'){
        res.write(`
           <html>
            <head>
                <title>Home - User Input</title>
                </head>
                <body>
                <h1>Enter Your details Here: </h1>
                <form action="/submit_details" method="POST">
                <input type="text" id="name" name="username" placeholder="Enter Your name "><br><br>
                <input type="radio" id="male" name="gender" value="male">
                <label for="male">Male</label>
                <input type="radio" id="female" name="gender" value="female">
                <label for="female">Female</label>
                <input type="submit" value="Submit">
                </form>
                </body>
            </html>
            `);
        return res.end();
    }else if(req.url.toLowerCase() === "/submit_details" && req.method == "POST"){
        // res.writeHead(301, {
        //     'Location': '/'
        // });
        
        //Now in this we grab data and print it 
        const body = [];
        let reqBody;
        const reqBodyObject = {};
        req.on('data', chunk => {
            // console.log(chunk);
            body.push(chunk);
        });
        req.on('end', ()=>{
            reqBody= Buffer.concat(body).toString();  // fullBody is declare in this it only lies in this scope
            console.log(reqBody);
            const params = new URLSearchParams(reqBody);
            
            for (const [key, val] of params.entries()){
                reqBodyObject[key] = val;
            };
            // reqBodyObject = Object.fromEntries(params);    //it is a shortcut way to do this
            let jsonReqBodyObject = JSON.stringify(reqBodyObject);
            // fs.appendFileSync('userData.txt', jsonReqBodyObject );  //use to store the data in file
            res.write(`
           <html>
            <head>
                <title>After Post Req.</title>
                </head>
                <body>
                <h1>Hello, ${reqBodyObject.username}</h1>
                </body>
            </html>
            `);
            return res.end();
        }); 

          // here in this we get undefined because this code is executed before req.on(end) 
        // res.write(`
        //    <html>
        //     <head>
        //         <title>After Post Req.</title>
        //         </head>
        //         <body>
        //         <h1>Hello, ${reqBodyObject.username}</h1>
        //         </body>
        //     </html>
        //     `);
        //     return res.end();     //due to code execute here first it returns response without show anything
         
    }else{
        return res.end("404 Page not found");
    }
});

myServer.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`);
});