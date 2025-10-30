const mongaoose = require("mongoose")
const userSchema = new mongaoose.Schema({
    username: String,
    email: String,
    password: String,
    age: Number,
    gender: {
        type:String,
        enum:['Male,Female']
    }
})

const userModel = mongaoose.model('user',userScema)

module.exports = userModel