const jwt = require('jsonwebtoken')
const userModel = require('../Model/user.Model.js')

async function isAuthenticated (req,res,next) {
    try{
const token = res.cookies.token
    // checking the token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }
    // verify token 
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    // finding user
    const user = await userModel.findById(decoded.userId).select("-password")


    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
   
    req.user = user;

 
    next();
    }catch(err){
        return res.status(401).json({
      success: false,
      message: "Invalid or Expired Token",
      error: err.message,
    });

    }

}

module.exports = {
    isAuthenticated
}