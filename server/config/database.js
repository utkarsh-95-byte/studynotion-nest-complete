const mongoose = require("mongoose");

exports.connect = async () => {
  const { MONGODB_URI, MONGODB_URL } = process.env;
  if (MONGODB_URI && MONGODB_URL && MONGODB_URI !== MONGODB_URL) {
    throw new Error("Express MongoDB settings disagree");
  }
  const uri = MONGODB_URI || MONGODB_URL;
  if (!uri) throw new Error("MONGODB_URI is required for Express");
  const database = decodeURIComponent(uri.split("?")[0].split("/").at(-1) ?? "");
  if (/^studynotion_(dev|test)$/i.test(database)) {
    throw new Error("The conventional lab database is reserved for its isolated Nest profile");
  }
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
};
