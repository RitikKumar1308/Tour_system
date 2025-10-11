const mongoose = require('mongoose');
const { create } = require('./userModel');
const tourModel = require('./toursModel');
const reviewSchema = new mongoose.Schema({
    review:{
        type:String,
        trim:true,
        required:[true,"review can not be empty"]
    },
    rating:{
        type:Number,
        minlength:[1,"ratting should be above 1"],
        maxlength:[5,"ratting should be below 5"]
    },
    user:{
        type:mongoose.Schema.ObjectId,
        ref:"User"
    },
    tour:{
        type:mongoose.Schema.ObjectId,
        ref:"Tour"  
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },
},{
    toJSON:{virtuals:true},
    toObject:{virtuals:true}    
});
// reviewSchema.pre(/^find/,function(next){
//     this.populate({
//         path:"user",
//         select:"name email"
//     }).populate({
//         path:"tour",
        
//     })
//     next();
// })
reviewSchema.statics.calculateAvgRating = async function(tourId){
    const stats = await this.aggregate([
        {
            $match:{
                tour:tourId
            }
        },
        {
            $group:{
                _id:"tour",
                nRating:{$sum:1},
                avgRatting:{$avg:"$rating"}
            }
        }
    ]);
    await tourModel.findByIdAndUpdate(tourId,{
        ratingsQuantity:stats[0].nRating,
        ratingsAverage:stats[0].avgRatting
    })
}

reviewSchema.post('save',async function(){
    this.constructor.calculateAvgRating(this.tour);
})
reviewSchema.pre('save',async function(next){
    this.r = await this.findOne();
    // console.log(this.r.tour)
    next();
})
reviewSchema.post('/^findOneAnd',async function(){
    this.r.constructor.calculateAvgRating(this.r.tour);
})
const  Review= mongoose.model("Review",reviewSchema);
module.exports=Review;