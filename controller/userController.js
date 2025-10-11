const factoryHandler=require('./handlerFactory');
const userModel=require('../model/userModel');

//we can't create user with this
exports. createUser=(req,res,next)=>{
    return res.status(500).json({message:"user route is not defined now"});
}
exports.getMe=(req,res,next)=>{
    req.params.id= req.user.id;
    next();
}
exports. getUserById=factoryHandler.getOne(userModel);
exports.getAllUsers=factoryHandler.getAll(userModel);

//do not update password with this
exports. updateUser=(factoryHandler.updateOne(userModel));
exports. deleteUser =factoryHandler.deletedOne(userModel);