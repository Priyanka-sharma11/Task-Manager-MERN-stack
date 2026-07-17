const express = require('express')
const Router = express.Router()
const {registerUser, loginUser, logoutUser,getCurrentUser} = require('../controllers/auth.controllers')
const { authMiddleware } = require('../middleware/auth.middleware')
const validate = require("../middleware/validate.middleware")
const { registerSchema, loginSchema } = require('../validations/auth.validation')



Router.post('/register',validate(registerSchema),registerUser)
Router.post('/login',validate(loginSchema),loginUser)
Router.post('/logout',logoutUser)
Router.get('/me',authMiddleware,getCurrentUser);



module.exports= Router      