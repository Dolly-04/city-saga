const mongoose =require("mongoose");
const feedbackSchema=new mongoose.Schema({
    name:{
        type:String,
        required: true,
    },
    phone:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required: true,
        unique: true,
        lowercase:true,
    },
    city:{
        type:String,
        required:true,
    },
    person:{
        type:String,
        required:true,
    },
    message:{
        type:String,
        required:true,
    },
});
module.exports =mongoose.model("Feedback",feedbackSchema);