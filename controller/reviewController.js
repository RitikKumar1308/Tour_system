
const Review = require('../model/reviewModel');
const catchAsync =require('../utils/catchAsync');
const factoryHandler=require('./handlerFactory');

exports.setTourUserIds=(req,res,next)=>{
    if(!req.body.tourId){
        req.body.tour=req.params.tourId;
        req.body.user=req.user.id;
        next();
    }
}
// exports.createReview= catchAsync(async(req,res,next)=>{
//     const {review,raring,tour,user}=req.body;
//     const newReview = await Review.create({
//         review,raring,tour,user
//     });
//     res.status(201).json({
//         status:"succes",
//         data:{
//             review:newReview
//         },
//         message:"review is created succesfully"
//     })
// });
exports.createReview=factoryHandler.createOne(Review);
// exports.getAllReview = catchAsync(async(req,res,next)=>{
// //     console.log("here is params",req.params.tourId);
// //     const filter={};
// //     if(req.params.tourId){
// //         filter.tour=req.params.tourId;
// //     }
// //     const reviews = await Review.find(filter);
// //     res.status(200).json({
// //         status:"success",
// //         results:reviews.length,
// //         data:{
// //             reviews
// //         }
// //     })  
// });
exports.getAllReview=factoryHandler.getAll(Review);
exports.getReviewById=factoryHandler.getOne(Review);
exports.deleteReview= factoryHandler.deletedOne(Review);
exports.updateReview = factoryHandler.updateOne(Review);;