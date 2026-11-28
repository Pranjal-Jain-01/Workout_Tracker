const UserModel = require('../models/user.models')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')



async function registerUser(req, res) {
 
    try{

    const {name, email , password} = req.body;
    
    if(!name || !email || !password){
        return res.status({
            message:"All fields are required"
        })
    }

    const isUserExist = await UserModel.findOne({email: email.toLowerCase()});



    if(isUserExist){
        return res.status(400).json({
            message: "Email already Registered"
        })
    }


    const hash = await bcrypt.hash(password, 10);
    
    const user = await UserModel.create({
        name, 
        email: email.toLowerCase(),
        password: hash,

    })
    const token = jwt.sign({
        userId: user._id
    }, process.env.JWT_SECRET);


    res.status(201).json({
        message: "User registered Successfully",
        token, 
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            password: user.password
        }
    })

}
catch(error) {
        return res.status(500).json({
            message : "Server error during Registration",
            error: error.message
        })
    }
}

async function loginUser(req, res) {

    try{

        const {name , email, password} = req.body;
        
        if(!(password) || !(email)){
            return res.status(400).json({
                message: "Please fill both information"
            })
        };
        

        const user = await UserModel.findOne({email: email.toLowerCase()});


        if(!user) {
            return res.status(404).json({
                message:"User not found"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if(!isPasswordValid) {
            return res.status(400).json({
                message: "Incorrect Password"
            })
        }
 
        const token = jwt.sign({
            id: user._id

         }, process.env.JWT_SECRET)
        
         
        return res.status(201).json({
             message: "User logged in Successfully"
             , token , user
            })
        }

    catch(error) {
            return res.status(500).json({
            message : "Server error during Login",
            error: error.message
        })
    }
}

async function logoutUser(req, res){
    try {
    return res.status(200).json({
      message: 'User logged out successfully',
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Server error during logout',
      error: error.message,
    });
}
    
}


module.exports = {
    registerUser,
    loginUser,
    logoutUser
}