const jwt = require("jsonwebtoken");

const genToken = (userId, res) => {
    const payload = { id: userId };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });
    // set this token in cookie 
    res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
    });
};

module.exports = {
    genToken
}