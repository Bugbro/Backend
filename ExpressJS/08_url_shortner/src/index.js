const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const urlRoute = require("./routes/url.js");
const staticRouter = require("./routes/staticRouter.js");
const { connectDb } = require("./config/dbConnect");

//config dotenv 
dotenv.config();

const PORT = process.env.PORT;
const app = express();

//connect DB
connectDb();

app.set("view engine", "ejs");
app.set("views", path.resolve("./src/views"));

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false}));

//routes
app.use("/url", urlRoute);
app.use("/", staticRouter);


app.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`); 
});