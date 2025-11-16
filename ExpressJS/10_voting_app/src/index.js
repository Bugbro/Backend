import express, { urlencoded } from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();
const PORT = process.env.PORT || 2000;

const app = express();

//middleware
app.use(express.urlencoded());
app.use(cookieParser());

app.listen(PORT, ()=>{
    console.log(`Server is running at ${PORT}`);
})