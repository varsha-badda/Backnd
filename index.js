const express = require("express")
const app = express()
const morgan = require('morgan')
const dbCon = require('./config/db')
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
app.get('/register',(req,res)=>{
    res.render('register')
})
app.post('/register',async (req,res)=>{
    const {username,email,password} = req.body
    const newUser = await userModel.create({
        username:username,
        email:email,
        password:password
    })
    res.send(newUser)
})
app.get('/get-users',(req,res)=>{
    userModel.find({
        username:'varsha'
    }).then((user) => {
        res.send(user)
    })
})

app.get('/update-user',async (req,res)=>{
    await userModel.findOneAndUpdate({
        username : 'varsha'
    }, {
        email:'vv@gmail.com'
    })
    res.send('user updated')
})

app.get('/delete-user',async (req,res)=>{
    await userModel.findOneAndDelete({
        username:'anitha'
    })
    res.send("user deleted")
})

app.post('/get-form-data',(req,res)=>{
    console.log(req.body)
    res.send('received')
})


app.listen(4000)