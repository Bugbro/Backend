const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next)=>{
    try {
        const token = req.cookies.token;
        if(!token){
            return res.redirect("/auth/login");
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: decoded.id };
        next();

    } catch (error) {
        console.log("Error while verify token");
        return res.redirect("/auth/login");
    }
};

module.exports = {
    verifyToken
}