const userModel = require('../Model/user.Model.js')
 const bcrypt = require('bcrypt');
 const jwt = require('jsonwebtoken')


  async function registerController(req,res){

    try {
        const { fullName, email , password } = req.body;
    // at first we will check if all the fields are provided or not
    if(!email || !fullName || !password){
        return res.status(400).json({
            success: false,
            message:"All fields are required"
        })
    }
    const IsUserExist  = await userModel.findOne({ email})
    // agar user exist krta hoga tho 
    if(IsUserExist) {
      return  res.status(409).json({
        success: false,
        "message":"User already exist with this email"
      })
    }
     const hashedPassword = await bcrypt.hash(password,10);
      
     // here creating the user 
      const user = await userModel.create({
        fullName,
        email,
        password :hashedPassword
      })

//       const token = jwt.sign({
//         userId : user._id,
//         role : user.role
//       },
//       process.env.JWT_SECRET,
//       {
//           expiresIn: "2d",
//       }
//     )
//     // here we will set tiken in the cookie
   
//     res.cookie("token", token, {
//     httpOnly: true,
//     maxAge: 2 * 24 * 60 * 60 * 1000
// });
    
const userResponse = {
  id:user._id,
  fullName:user.fullName,
  email:user.email,
  role:user.role
}

    return res.status(201).json({
    success: true,
    message: "User registered successfully",
    user: userResponse
    
});

    }
    catch(err){
       return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    })
  

 }

  }
async function loginController (req,res){
  try{
     const {email, password} = req.body

   if(!password || !email){
    return res.status(400).json({
      success:false,
      message:"All fields are required"
    })
   }

   const user = await userModel.findOne({email})

   if(!user){
    return res.status(404).json({
      success : false,
      message : "User not found"
    })
   }
   const isMatch = await bcrypt.compare(password,user.password);
   
   if(!isMatch){
    return res.status(401).json({
      success:false,
      message:"Invalid Credential"
    })
   }
// generate the jwt token
       const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "2d",
      }
    );
// set cookies
res.cookie("token",token,
   {
      httpOnly: true,
      maxAge: 2 * 24 * 60 * 60 * 1000,
    }
)
return res.status(200).json({
  success :true,
  message :"User loggedd in successfully",
  user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
})
  }catch(err){
    return res.status(500).json({
      success:false,
      message:"Internal server error",
       error: err.message,
    });
  }
}
async function logoutController(req,res){
  try{
    res.clearCookie("token");

    return res.status(200).json({
      success: true,
      message: "User logged out successfully",
    });

  }catch(err){
      return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });

  }
}
module.exports = {
    registerController,
    loginController,
    logoutController
}
  