const Feedback= require('../models/feedbackModel');

exports.feedback = async (req, res) => {
    const { name, phone, email, city, person, message } = req.body;

    if (!name || !phone || !email || !city || !person || !message) {
        return res.status(400).json({message: "All fields are necessary"});
    }

    try{
        const newFeedback=new Feedback({name, phone, email, city, person, message});
        await newFeedback.save();
        console.log("feedback saved:",newFeedback);
        res.status(201).json({message:"Feedback submitted succesfully"});
    }
    catch(err){
        console.error("Error saving feedback:",err.message);
        res.status(500).json({message:"Server Error. Try again later"});
    }
}