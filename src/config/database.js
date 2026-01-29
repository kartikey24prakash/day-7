const mongoose = require('mongoose')

function connetToDb(){
    mongoose.connect(process.env.key)
    .then(()=>{
        console.log("server is connected to Database")
    })
}

module.exports = connectToDb