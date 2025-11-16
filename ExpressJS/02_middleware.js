const express = require('express');
const PORT = process.env.PORT || 3000;

const app = express();

//1.) app.use : to perform any task on evey request.
app.use((req, res, next)=>{
    console.log('Hello from the middleware 1');  // Here if not use next request stuck here
    next();
});

app.use((req, res, next)=>{
    console.log("Hello fromm middleware 2");
    next();
});

app.get("/", (req, res)=>{
    console.log(req.url);
    res.send("Hello from server");
});


//2.) define a specific middleware for specific method and url

app.get('/specific', (req, res, set)=>{
    console.log("Hello from specific path middleware 1"); // use next here also & I am using set naming 
    set();
});

app.get("/specific", (req, res)=>{
    res.send("Hello from the specific after middleware run");
});

//3.)  Create a function middleware and then pass it  specific method

function mid1 (req, res, next){
    console.log("Function Middleware 1");
    next();
}
function mid2( req, res, next){
    console.log(`Function middleware 2  at URL is ${req.url}`);
    next();
}

app.get("/function_middleware", [mid1, mid2], (req, res)=>{
    res.send("Hello from the function middleware");
});



app.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`);
});