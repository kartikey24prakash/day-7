const express = require('express')
const app =express()
const nodeModel = require("./model/note.model")
const noteModel = require('./model/note.model')

const note ={

}
app.use(express.json())

app.post("/note",async(req,res)=>{
    const{title,description}=req.body
    const note =await noteModel.create({
        title,description
    })
    res.status(201).json({
        message:"note created",
        note
    })
    console.log(req.body)
})

app.get("/note",async(req,res)=>{
    const note = await noteModel.find()
    res.status(200).json(note)
})






module.exports=app