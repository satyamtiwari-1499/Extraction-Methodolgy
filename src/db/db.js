const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://entertainmentduniya163:8PYsWGKeQbdxWo5a@backendsat.iavemro.mongodb.net/EmailVault");
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Problem occured in connectDB Function ");
    process.exit(1);
  }
};

module.exports= connectDB;
