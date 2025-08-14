
const mongoose =require("mongoose");
const hotelSchema=new mongoose.Schema({
    image:{
        type:String,
        required:true, 
    },
    name:{
        type:String,
        required: true,
    },
    price:{
        type:String,
        required: true,
    },
    city:{
        type:String,
        required:true,
    },
    f1:{
        type:String,
        required:true,
    },
    f2:{
        type:String,
        required:true,
    },
    f3:{
        type:String,
        required:true,
    },
    btn:{
        type:String,
        required:true,
    },
});
module.exports =mongoose.model("Hotel",hotelSchema);

