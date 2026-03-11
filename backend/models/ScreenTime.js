const mongoose = require("mongoose");

const ScreenSchema = new mongoose.Schema({
  email:String,
  hours:Number,
  date:Date
});

module.exports = mongoose.model("ScreenTime",ScreenSchema);