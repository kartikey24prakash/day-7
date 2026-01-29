// const connectToDb = require("./src/config/database")
const app=require('./src/app.js')
require ('dotenv').config()


const mongoose = require('mongoose')
function connetToDb(){
    mongoose.connect(process.env.key)
    .then(()=>{
        console.log("server is connected to Database")
    })
}
connetToDb()


app.listen(3000,()=>{
    console.log("server is running on port 3000");    
})