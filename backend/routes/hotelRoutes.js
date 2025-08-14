const express = require('express');
const router = express.Router();
const { bookHotel, cancelBooking, getAllHotels,addHotels } = require('../controllers/bookingController');

router.post('/book-hotel', bookHotel);
router.delete('/cancel-booking', cancelBooking);
router.get('/hotels',getAllHotels);
router.post('/hotels',addHotels);


module.exports = router;
