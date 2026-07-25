const mongoose = require('mongoose')

const ConnectToDb =  async()=>{
 try {
  await mongoose.connect(process.env.MONGO_URI)
   console.log("Succesfully connected to db")
 } catch(err){
      console.error("❌ MongoDB Connection Failed");
    console.error(error.message);

 }
}


module.exports = ConnectToDb;
