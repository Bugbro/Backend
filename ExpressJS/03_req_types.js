const express = require('express');
const PORT = process.env.PORT || 3000;

const app = express();

//GET Method
app.get("/", (req, res)=>{
    console.log("Get Method", req.method);
    res.send("Hello from server");
});

//POST method
app.post("/", (req, res)=>{
    console.log(`Method is ${req.method}`);
    res.send("This is post method");
});

//PUT
app.put("/", (req, res)=>{
    console.log(`Method used : ${req.method}`);
    res.send("PUT method executed");
});

//patch
app.patch("/",(req, res)=>{
    console.log(`Method is : ${req.method}`);
    res.send("PATCH method executed.")
});

//DELETE
app.delete("/", (req, res)=>{
    console.log(`Method is : ${req.method}`);
    res.send("DELETE method executed.");
});


app.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`);
});