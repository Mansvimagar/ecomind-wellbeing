const mongoose = require("mongoose")

const CarbonSchema = new mongoose.Schema({

device:String,
hours:Number,
carbon:Number,
date:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Carbon", CarbonSchema)