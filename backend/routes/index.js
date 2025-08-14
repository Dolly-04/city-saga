const express=require("express");
const router=express.Router();
const authRoutes=require('./authRoute');
const feedbackRoute=require('./feedbackRoute');
const hotelRoutes=require('./hotelRoutes');

router.use('/auth',authRoutes);
router.use('/feedback',feedbackRoute);
router.use('/hotel',hotelRoutes);


module.exports=router;