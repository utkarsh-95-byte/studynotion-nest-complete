const mongoose = require("mongoose");

exports.connect = async () => {
  if (!process.env.MONGODB_URL) {
    throw new Error("MONGODB_URL is required for Express");
  }
  await mongoose.connect(process.env.MONGODB_URL, { serverSelectionTimeoutMS: 15000 });
};
