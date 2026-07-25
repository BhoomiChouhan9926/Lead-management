require("dotenv").config();
const app = require('./app.js')
const ConnectToDb = require('./Config/database.js')
// in this file we write the code to start the server and also in this file we connecth the server with the database
ConnectToDb();
app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})

