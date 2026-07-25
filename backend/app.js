// in this file we config the server

const express = require('express')

const app = express();
const authRouter = require('./Routes/auth.Routes.js')

app.use(express.json());

// this is the api for the authentication
app.use('/api/auth',authRouter)
app.get('/',(req,res)=>{
    res.send("Serever is running on port 3000")
})

module.exports = app