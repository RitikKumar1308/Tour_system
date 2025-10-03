const express = require('express');
const reviewController = require('../controller/reviewController');
const authController = require('../controller/authController');
const router=express.Router({mergeParams:true});

router.route('/')
.get(reviewController.getAllReview)
.post( authController.protect,authController.restrictsTo("user"), reviewController.setTourUserIds,reviewController.createReview);


router.route('/:id')
.delete(authController.protect,authController.restrictsTo("admin","user"), reviewController.deleteReview)
.patch(authController.protect,authController.restrictsTo("admin","user"), reviewController.updateReview)
.get(authController.protect, reviewController.getReviewById);


module.exports=router;
