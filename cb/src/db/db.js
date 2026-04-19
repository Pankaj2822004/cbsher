const mongoose = require('mongoose');

async function connectDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/mydatabase");

        console.log("MongoDB Connected (Local Compass)");
    } catch (err) {
        console.log("DB Error:", err);
    }
}

module.exports = connectDB;