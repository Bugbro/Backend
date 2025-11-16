const shortid = require("shortid");
const URL = require("../models/url.js");

// generate new shortID for URL
const generateNewShortUrl = async (req, res) => {
    try {
        const body = req.body;
        if (!body.url) return res.status(400).json({ error: "URL required" });
        const generateShortId = shortid();

        //create this url in database
        await URL.create({
            shortId: generateShortId,
            redirectedUrl: body.url,
            visitHistory: []
        });
        return res.render("home", {
            generateShortId
        })
        // return res.json({ id: generateShortId });  this is send as json
    } catch (error) {
        console.log("Error while generate the new short url.", error.message, req.body);
        return res.status(500).json({ message: "Something wrong went on Server while generating URL." });
    }
};

//2. Find by ID and redirected
const findUrlAndRedirect = async (req, res) => {
    try {
        const shortId = req.params.id;
        if(!shortId || shortId.trim() === "" ){ 
            return res.status(400).json({ message: "Short ID/URL needed."});
        }
        const entry = await URL.findOneAndUpdate(
            {
                shortId
            },
            {
                $push: {
                    visitHistory: {
                        timestamp: Date.now()
                    }
                }
            }
        );
        if(!entry){
            return res.json({ message: "Short Id does not match."})
        }
        return res.redirect(entry.redirectedUrl);
    } catch (error) {
        console.log("Error in finding url and upadeted", error.message);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

//3. Analytics where use can see all URL
const analyticsUrl = async (req, res)=>{
    try {
        const shortId = req.params.id;
        if(!shortId || shortId.trim() === ""){
            return res.status(400).json({ message: " Url ShortId needed."})
        }
        const result = await URL.findOne({ shortId });
        console.log(result);
        return res.status(200).json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory
        });
    } catch (error) {
        console.log("Error in analytics", error.message);
        return res.status(500).json({ message: "Internal Server error."});
        
    }
};

//4. Find all URL in DB
const allUrl = async (req, res)=>{
    const allUrls = await URL.find({}); // it return array of documents from collections
    return res.render("home", {
        urls : allUrls,
    });
};

module.exports = {
    generateNewShortUrl, findUrlAndRedirect, analyticsUrl, allUrl
}