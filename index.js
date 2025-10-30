const express = require("express")
const app = express()
const morgan = require('morgan')
app.use(morgan('dev'))

app.set("view engine","ejs")

app.use((req,res,next)=>{
    console.log("middleware")
    
    return next()
})
app.get('/',(req,res)=>{
    res.render("index")
})
app.get('/about',(req,res)=>{
    res.send("About Page")
})
app.get('/profile',(req,res)=>{
    res.send("profile Page ")
})
app.listen(4000)