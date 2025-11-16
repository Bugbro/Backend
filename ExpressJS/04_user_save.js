// Understand objective- we take data from user in post method use POSTMAN in json format
// then parse it and save it in file and redirect user to all user page.
const express = require('express');
const fs = require("fs");
const PORT = process.env.PORT || 3000;

const app = express();

//json parse middleware
app.use(express.json());

app.get("/", (req, res)=>{
    res.send("Hello from server");
});

app.post("/user", (req, res)=>{
    if(!req.body){
        res.send("Data needeed");
    }
    const name = req.body.name;
    const age = req.body.age;
    const phoneNum = req.body.phone;
    const data = `Name: ${name} Age: ${age} Mobile No.: ${phoneNum} \n`
    fs.appendFileSync("userData.txt", data);  //here use fs module to write in file text
    res.send("Data added successfully");

});


// 2.: Get query param and save it in file.

app.get("/query", (req, res)=>{
    const query = req.query.name;
    fs.writeFileSync("userQuery.txt", query );
    res.send("Query recieved");
});

app.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`);
});