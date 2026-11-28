const mongoose = require('mongoose');   
require('dotenv').config();

async function connectDB(){
    try{

        await mongoose.connect(process.env.MONGO_URI);
        console.log("CONNECTED TO MONGODB")
    }
    catch(error){
        console.log("CONNECTION ERROR")
    }
}

module.exports = connectDB;