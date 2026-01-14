const mongoose = require("mongoose");

const URI = process.env.MONGODB_URI;

const connectDb = async () => {
  try {
    await mongoose.connect(URI);
    console.log("completed mongodb");
  } catch (err) {
    console.log("failed mongodb");
    process.exit(0);
  }
};

module.exports = connectDb;
