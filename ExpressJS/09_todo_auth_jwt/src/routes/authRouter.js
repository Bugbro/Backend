const express = require("express");
const { registerUser, registerPage, loginPage, loginUser, logoutUser } = require("../controllers/authController");
const router = express.Router();

router.get("/register", registerPage);
router.post("/register", registerUser );
router.get("/login", loginPage);
router.post("/login", loginUser);
router.get("/logout", logoutUser);

module.exports = router;