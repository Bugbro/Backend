// Create a basic server with the help of http 

const http = require('http');

// from http createServer and pass a handler function in it.
const myServer = http.createServer((req, res)=>{
    console.log(`New request receive. at ${req.url} and method is : ${req.method} `);
    res.setHeader('Content-Type', 'text/html');
    res.write(`
        <html>
        <head>
        <title>Page Title Here</title>
        </head>
        <body>
        <h1>Hello from the server side</h1>
        </body>
        </html>
        `);
    res.end();
    // process.exit(0);  here this is useed to end server totaly forcefully
});

// now we need a port from where it listen client request.
myServer.listen(3000, ()=>{
    console.log(`Server is running at 3000`); 
}); 