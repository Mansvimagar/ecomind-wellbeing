const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const carbonRoutes = require("./routes/carbonRoutes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/ecomind")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err))

app.use("/api", carbonRoutes)

app.get("/", (req,res)=>{
res.send("Server Working")
})

app.listen(5000, ()=>{
console.log("Server running on port 5000")
})