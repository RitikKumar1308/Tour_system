const appError = require("../utils/errorHandle");
const catchAsync = require('../utils/catchAsync');
const { Model } = require("mongoose");
const apiFeatures = require("../utils/apiFeatures");

exports.deletedOne= Model=>catchAsync(async(req,res,next)=>{
    const doc= await Model.findByIdAndDelete(req.params.id);
            if(!doc){
                return next(new appError("invalid _id",404))
            }   
            return res.status(204).json({status:"sucess",data:null})
         
});
exports.updateOne =Model=>catchAsync(async(req,res,next)=>{
    const doc = await Model.findByIdAndUpdate(req.params.id,req.body,{
        new:true,
        runValidators:true
    });
    if(!doc){
        return next(new appError("invalid_id",400));
    }
    return res.status(200).json({status:"sucess",data:doc})
})
exports.createOne = Model =>catchAsync(async(req,res,next)=>{
    const doc= await Model.create(req.body);
        return res.status(201).json({status:"sucess",data:{data:doc}})  
})
exports.getOne =(Model,popOptions)=>catchAsync( async(req,res,next)=>{
    console.log("here is id",req.params.id);
    let query = Model.findById(req.params.id);
    if(popOptions){
        query=query.populate(popOptions);

    }
    const doc = await query;
    if(!doc){
        return next(new appError("invalid _id",404))
    }      
    return res.status(200).json({status:"sucess",data:{data:doc}}); 
    
    

});

exports.getAll=Model=>catchAsync(async(req,res,next)=>{
    const filter ={};
    if(req.params.tourId)filter.tour=req.params.tourId
    const feature =new apiFeatures(Model.find(filter),req.query)
    .filter()
    .sort()
    .fields()
    .pages();
    // const doc= await feature.query.explain();
    const doc= await feature.query;
    return res.status(200).json(
        {status:"sucess",
            result:doc.length,
            data:{data:doc}})
})
