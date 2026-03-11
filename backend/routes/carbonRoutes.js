const express = require("express")

const router = express.Router()

const Carbon = require("../models/Carbon")

router.post("/carbon", async(req,res)=>{

try{

const data = new Carbon(req.body)

await data.save()

res.json({message:"Carbon data saved"})

}

catch(err){

res.status(500).json(err)

}

})


router.get("/carbon", async(req,res)=>{

const data = await Carbon.find()

res.json(data)

})

module.exports = router