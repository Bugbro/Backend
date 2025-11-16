const express = require("express");
const { todoHomePage } = require("../controllers/homeController");
const router = express.Router();

router.get("/", todoHomePage );

module.exports = router;