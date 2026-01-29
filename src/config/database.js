const mongoose = require('mongoose')

function connetToDb(){
    mongoose.connect("mongodb+srv://bhaiyazi58_db_user:skywLx16tQAznJ9z@mee.yhzlqhu.mongodb.net/")
    .then(()=>{
        console.log("server is connected to Database")
    })
}

module.exports = connectToDb