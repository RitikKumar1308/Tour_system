const express = require('express');
const router=express.Router();
const userController = require('../controller/userController');
const authController =require('../controller/authController');

router.post('/signup',authController.signup);
router.post('/login',authController.login)
router.post('/forgotPassword',authController.forgetPassword);
router.patch('/resetpassword/:token',authController.resetPassword);
router.post('/updatePassword',authController.protect,authController.updatePassword);
router.post('/updateme',authController.protect,authController.updateMe);
router.post('/deleteme',authController.protect,authController.deleteMe);

router.get('/me',authController.protect,userController.getMe,userController.getUserById);

router.use(authController.protect);

router.route('/')
.get(userController.getAllUsers)
.post(userController.createUser);

router.use(authController.restrictsTo("admin","lead-guide"));
router.route('/:id')
.get(userController.getUserById)
.patch(userController.updateUser)
.delete(authController.protect, authController.restrictsTo("admin","lead-guide"),userController.deleteUser);
module.exports=router;
