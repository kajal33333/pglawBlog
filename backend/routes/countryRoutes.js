const express=require("express")
const asyncHandler = require("../middleware/asyncHandler")
const db = require("../models")
const router=express.Router()
const Country=db.Country

router.get("/",asyncHandler(async(req,res,next)=>{
    const countries=await Country.findAll()

    res.status(200).json({
        success:true,
        data:countries
    })
}))

module.exports=router