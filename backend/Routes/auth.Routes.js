const express  = require('express');

const authRouter = express.Router();
const {registerController} = require('../Controllers/auth.Controller.js')
const {loginController}  = require('../Controllers/auth.Controller.js')
const {logoutController} = require('../Controllers/auth.Controller.js')

authRouter.post('/register',registerController);
authRouter.post('/login',loginController);
authRouter.post('/logout',logoutController)

module.exports = authRouter;