const mongoose = require('mongoose');

const connectDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI); 
        console.log("Mongo DB Connected Successfully.");
    } catch (error) {
        console.log("Error while connecting db..... ->", error.message);
        process.exit(1);      //stops event loop(execution stop immediately) and 1 for failure.
    }
};

module.exports = {
    connectDb
}