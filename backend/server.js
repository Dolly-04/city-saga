const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// const itemRoutes=require('./routes/itemRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const sampleRoutes = require('./routes/index');
const hotelRoutes = require('./routes/hotelRoutes.js');

app.use('/api/hotel', hotelRoutes);
app.use('/api', sampleRoutes);

// app.use('/api/items',itemRoutes);
// app.use('/api/data',itemRoutes);

mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
    })

.catch(err => console.error('MongoDB connection failed:', err));