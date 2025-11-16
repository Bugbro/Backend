const mongoose = require('mongoose');

const dbConnect = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB connect succesfully");
    } catch (error) {
        console.log("Error while connect DB", error.message);
        process.exit(1);
    }
};

module.exports = {
    dbConnect
}