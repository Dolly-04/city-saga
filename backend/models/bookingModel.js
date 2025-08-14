
const mongoose =require("mongoose");
const bookingSchema=new mongoose.Schema({
    name:{
        type:String,
        required: true,
    },
    email:{
        type:String,
        required: true,
        lowercase:true,
    },
    date:{
        type:Date,
        required:true,
    },
    hotel:{
        type:String,
        required:true,
    },
    city:{
        type:String,
        required:true,
    },
    price:{
        type:String,
        required:true,
    },
});
module.exports =mongoose.model("Booking",bookingSchema);

