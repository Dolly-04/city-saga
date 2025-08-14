const Booking = require('../models/bookingModel');
const Hotel=require('../models/HotelModel');

exports.bookHotel =async (req, res) => {
  const { name, email, date, hotel, city, price } = req.body;

  if (!name || !email || !date || !hotel || !city || !price) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try{

    const newBooking = new Booking({
      name,
      email,
      date,
      hotel,
      city,
      price
    });

   await  newBooking.save();
   console.log("Booking received:", newBooking);
   res.status(201).json({message: `Booking confirmed at ${hotel} in ${city} for ${name}`});
  }
  catch(err){
    console.error("Error saving booking:", err.message);
    res.status(500).json({ message: "Server Error. Try again later" });
  } 
}

//Booking cancellation
exports.cancelBooking = async (req, res) => {
  try {
    const { email, hotel, date } = req.body;

    const result = await Booking.findOneAndDelete({ email, hotel, date });

    if (!result) {
      return res.status(404).json({ message: "Booking not found." });
    }

    res.status(200).json({ message: "Booking cancelled successfully." });
  } catch (err) {
    res.status(500).json({ message: "Error cancelling booking.", error: err });
  }
}
//get all hotels
exports.getAllHotels=async(req,res)=>{
  try{
    const hotels=await Hotel.find();
    res.status(200).json(hotels); 
  }
  catch(err){
    res.status(500).json({error:"Failed to fetch hotels"});
  }
}

//Post a new hotel
exports.addHotels=async(req,res)=>{
  try{
    const{
      image,
      name,
      price,
      city,
      f1,
      f2,
      f3,
      btn,
    }=req.body;

    if(!image || !name || ! price || !city || !f1 || !f2|| !f3 || !btn){
      return res.status(400).json({
        message:"All fields are required"
      });
    }

    const hotelData=await Hotel.create({
      image,
      name,
      price,
      city,
      f1,
      f2,
      f3,
      btn,
    });

    return res.status(201).json({
      message:"Hotel added successfully",
      data:hotelData
    });
  }
  catch(err){
    res.status(500).json({message:err.message});
  }
}


