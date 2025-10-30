const express = require("express")
const app = express()
const morgan = require('morgan')
const userModel = require('./models/user')
app.use(morgan('dev'))


app.set("view engine","ejs")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))
app.get('/',(req,res)=>{
    res.render("index")
})
app.get('/about',(req,res)=>{
    res.send("About Page")
})
app.get('/profile',(req,res)=>{
    res.send("profile Page ")
})
app.post('/get-form-data',(req,res)=>{
    console.log(req.body)
    res.send('received')
})

app.listen(4000)