const mongoose = require("mongoose")
const connection = mongoose.connect('mongodb://0.0.0.0/Backnd p').then(()=>{
    console.log("connected")
})
module.exports = connection