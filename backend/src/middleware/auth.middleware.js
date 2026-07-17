const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');


const authMiddleware = asyncHandler(async(req,res,next)=>{
    
    const token = req.cookies.token;

    if(!token){
       throw new ApiError(401,"User not logged in")
    }

    try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.userId = decoded.id;
        
    next()
    }
    catch(err){
        return res.status(401).json({
            message:"Invalid Token"
        })
    }

})

module.exports = {authMiddleware}