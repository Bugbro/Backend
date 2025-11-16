const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const { dbConnect } = require('./config/dbConnect');
const homeRouter = require("./routes/homeRouter");
const todoRouter = require("./routes/todoRouter");
const authRouter = require("./routes/authRouter");
dotenv.config();
dbConnect();

const app = express();
const PORT = process.env.PORT;

app.set("view engine", "ejs");
app.set("views", path.resolve("./src/views"));

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false}));
app.use(cookieParser());

//routes
app.use("/", homeRouter);
app.use("/todo", todoRouter);
app.use("/auth", authRouter );

app.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`);
});