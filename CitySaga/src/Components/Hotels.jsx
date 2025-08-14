import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Nav from '../Components/Nav.jsx'
import Footer from '../Components/Footer.jsx'
import '../Styles/Hotels.css'
import delhiHotel from '../images/delhiHotel.png'
import chandigarhHotel from '../images/chandigarhHotel.png'
import amritsarHotel from '../images/amritsarHotel.png'
import varanasiHotel from '../images/varanasiHotel.png'
import delhiHotel2 from '../images/delhiHotel2.png'
import chandigarhHotel2 from '../images/chandigarhHotel2.png'
import amritsarHotel2 from '../images/amritsarHotel2.png'
import varanasiHotel2 from '../images/varanasiHotel2.png'
import delhiHotel3 from '../images/delhiHotel3.png'
import chandigarhHotel3 from '../images/chandigarhHotel3.png'
import amritsarHotel3 from '../images/amritsarHotel3.png'
import varanasiHotel3 from '../images/varanasiHotel3.png'
import delhiHotel4 from '../images/delhiHotel4.png'
import chandigarhHotel4 from '../images/chandigarhHotel4.png'
import amritsarHotel4 from '../images/amritsarHotel4.png'
import varanasiHotel4 from '../images/varanasiHotel4.png'

function Hotels() {
  const [selectedCity, setSelectedCity] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', date: '' });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [allHotels,setAllHotels]=useState([]);
  const [loading,setLoading]=useState(true);

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
  }

  const handleBookClick = (hotel) => {

    const loggedInUser = JSON.parse(localStorage.getItem("user"));

    if (!loggedInUser) {
      alert("Please login first before booking");
      return; 
    }
    setSelectedHotel(hotel);
    setShowForm(true);
    setBookingConfirmed(false);
    setFormData({ name: '', email: '', date: '' });
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }
//fetch data from backend
  useEffect(()=>{
    const fetchHotel=async()=>{
      try{
        const response=await fetch("http://localhost:5000/api/hotel/hotels");

        const data=await response.json();
        setAllHotels(data);
        setLoading(false);
      }
      catch(error){
        console.error("Error fetching doctor data:",error);
      }
    };
    fetchHotel();
  },[]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:5000/api/hotel/book-hotel', {
        hotel: selectedHotel.name,
        city: selectedHotel.city,
        price: selectedHotel.price,
        ...formData
      });
      alert(response.data.message);
      setBookingConfirmed(true);
    } catch (error) {
      alert('User already exists or booking failed');
      console.log(error);
    }
  }

  const handleCancelBooking = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.delete('http://localhost:5000/api/hotel/cancel-booking', {
        data: {
          email: formData.email,
          hotel: selectedHotel.name,
          date: formData.date
        }
      });
      alert(response.data.message);
      setShowForm(false);
      setFormData({ name: '', email: '', date: '' });
      setBookingConfirmed(false);
    } catch (error) {
      alert('Cancellation failed');
      console.error(error);
    }
  }


  const filteredHotels = selectedCity === "all" ? allHotels : allHotels.filter(hotel => hotel.city.toLowerCase() === selectedCity);

  return (
    <>
      <Nav />
      <div className='hotels-container'>
        <header>
          <h1><i className="fa-solid fa-hotel"></i> Find Your Stay</h1>
          <p>Choose your city and see top hotels with interactive results</p>
        </header>

        <div className="hotels-search-bar">
          <label htmlFor="city">Select City:</label>
          <select id="city" onChange={handleCityChange} value={selectedCity}>
            <option value="all">All Cities</option>
            <option value="delhi">Delhi</option>
            <option value="chandigarh">Chandigarh</option>
            <option value="amritsar">Amritsar</option>
            <option value="varanasi">Varanasi</option>
          </select>
        </div>

        <div className="hotels-container-hotels">
          {
            filteredHotels.map((item, index) => (
              <div className="hotels-card" key={index}>
                <img src={item.image} alt={item.name} />
                <h2>{item.name}</h2>
                <p className="hotels-price">{item.price}</p>
                <p className="hotels-city">City: {item.city}</p>
                <ul className="hotels-features">
                  <li>{item.f1}</li>
                  <li>{item.f2}</li>
                  <li>{item.f3}</li>
                </ul>
                <button className="hotels-book-btn" onClick={() => handleBookClick(item)}>{item.btn}</button>
              </div>
            ))
          }
        </div>

        {showForm && (
          <div className="booking-form-modal">
            <div className="booking-form">
              <h2>{bookingConfirmed ? "Booking Confirmed for:" : "Book:"} {selectedHotel.name}</h2>
              {!bookingConfirmed ? (
                <form onSubmit={handleSubmit}>
                  <label htmlFor="name">Name:</label>
                  <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
                  <label htmlFor="email">Email:</label>
                  <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                  <label htmlFor="date">Booking Date:</label>
                  <input type="date" name="date" value={formData.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} required />
                  <button type="submit">Confirm Booking</button>
                  <button type="button" onClick={() => setShowForm(false)}>Close</button>
                </form>
              ) : (
                <>
                  <p><strong>Name:</strong> {formData.name}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Date:</strong> {formData.date}</p>
                  <button onClick={handleCancelBooking}>Cancel This Booking</button>
                  <button onClick={() => setShowForm(false)}>Close</button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  )
}

export default Hotels;
