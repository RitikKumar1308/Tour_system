const express = require('express');
const router=express.Router();
const tourController = require('../controller/tourController');
const authController = require('../controller/authController');
const reviewRouter = require('./reviewRouter');
// router.param("id",tourController.checkinId)
router.route('/tourStats').get(tourController.tourStats)
router.route('/monthlyPlan/:year').get( authController.protect,authController.restrictsTo("guide",'lead-guide','admin'),tourController.monthlyPlan);
router.route('/tours-within/:distance/center/:latlng/unit/:unit').get(tourController.getTourWithIn);
router.route('/distance/:latlng/unit/:unit').get(tourController.distanceFromPoint)
router.use('/:tourId/reviews',reviewRouter);


router.route('/')
.get(tourController.getAllTours)
.post(authController.protect, authController.restrictsTo("admin","lead-guide"),tourController.createTour);
router.route('/:id')
.get(tourController.getTourById)
.patch( authController.protect,authController.restrictsTo('admin','lead-guide'),tourController.updateTour)
.delete(authController.protect,authController.restrictsTo("admin","lead-guide"), tourController.deleteTour);

module.exports=router;
