const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/ecomind");

const db = mongoose.connection;

db.on("open", () => {
  console.log("MongoDB Connected");
});

module.exports = mongoose;