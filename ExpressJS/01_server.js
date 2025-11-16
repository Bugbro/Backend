const express = require('express');
const PORT = process.env.PORT || 3002;

//initialiZE
const app = express();

//a response for the home path with method get

app.get("/", (req, res)=>{
    res.send("Hello from server");
    res.send("Hello again ");  // we don't because it end the response in up line
});

app.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`);
});