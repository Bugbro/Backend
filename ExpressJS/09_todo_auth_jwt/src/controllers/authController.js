const User = require("../models/user");
const bcrypt = require("bcrypt");
const { genToken } = require("../services/tokenService");

// show the register page
const registerPage = async(req, res)=>{
    return res.render("register");
}

//register the user in db
const registerUser = async(req, res)=>{
    try {
        const {username, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(400).json({message: "Email already exist. Please Login"});
        }
        const hashPassword = await bcrypt.hash(password, 9);
        const createdUser = await User.create({
            username,
            email, 
            password: hashPassword,
        });
        genToken(createdUser._id, res);
        return res.redirect("/");

    } catch (error) {
        console.log("Error while register user");
        console.log(error.message);
        return res.json({ message: "Internal server Error"});
    }
}

//show login page
const loginPage = (req, res)=>{
    return res.render("login");
};

//login the user
const loginUser = async (req, res)=>{
    try {
        const { email, password } = req.body;
        if(!email || !password){
            return res.json({message: "Email and password are required."});
        }
        const user = await User.findOne({ email });
        if(!user){
            return res.json({message: "Email not found"});
        };
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if(!isPasswordMatch){
            return res.json({message: "Password not correct"});
        }
        //generate the user token and assign it to cookie
        genToken(user._id, res);
        
        return res.redirect("/todo");
    } catch (error) {
        console.log("Error while login");
        console.log(error.message);
        return res.json({ message: "Internal server error"});
    }
};

const logoutUser = (req, res)=>{
    res.clearCookie("token");
    return res.redirect("/auth/login");
};

module.exports = {
    registerPage, registerUser, loginPage, loginUser, logoutUser
};