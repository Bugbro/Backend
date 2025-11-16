const express = require("express");
const { generateNewShortUrl, findUrlAndRedirect, analyticsUrl, allUrl } = require("../controllers/url");
const router = express.Router();


router.get("/:id", findUrlAndRedirect);
router.post("/", generateNewShortUrl);
router.get("/analytics/:id", analyticsUrl);
router.get("/get/allUrl", allUrl);
module.exports = router;