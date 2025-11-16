const http = require('http');
const PORT = process.env.PORT || 3000;  

const myServer = http.createServer((req, res)=>{
    console.log(`Requested url is : ${req.url} and method is : ${req.method}`);
    if(req.url === '/'){
        res.write(`
            <html>
            <head>
            <title>Home Page</title>
            </head>
            <body>
            <h1>Welcome to the / home page.</h1>
            </body>
            </html>
        `);
        return res.end();  //don't forget to end request otherwise connection stays open
    }else if(req.url === '/products'){
        res.write(`
            <html>
            <head>
            <title>Product Page</title>
            </head>
            <body>
            <h1>Welcome to the /products products.</h1>
            </body>
            </html>
        `);
        return res.end();
    }else{
        res.write(`
            <html>
            <head>
            <title>404 -Not found</title>
            </head>
            <body>
            <h1>Welcome to 404 Not found page.</h1>
            </body>
            </html>
        `);
        return res.end();
    }
});

myServer.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`);
});