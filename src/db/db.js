const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://[password]@backendsat.iavemro.mongodb.net/EmailVault");
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Problem occured in connectDB Function ");
    process.exit(1);
  }
};

module.exports= connectDB;
