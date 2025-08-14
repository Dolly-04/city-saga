import React, { useState } from 'react'
import '../Styles/Feedback.css'
import Nav from '../Components/Nav'
import Footer from './Footer'
import axios from 'axios'

function Feedback() {

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [city, setCity] = useState("");
    const [person, setPerson] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!name || !phone || !email || !city || !person || !message) {
            setError("All fields are necessary");
            return;
        }

        const data = { name, phone, email, city, person, message };

        try {
            const res = await axios.post("http://localhost:5000/api/feedback", data);


            if (res.status == 200 || res.status == 201) {
                setSuccess("Feedback sent succesfully");
                alert("Feedback submitted successfully");
            }
        }

        catch (err) {
            const errMsg = err.response?.data?.message || "Failed to sent feedback";
            setError(errMsg);
        }
    };
    return (
        <>
            <Nav />
            <div className="tours-dv6">
                <h1>Plan Your Journey</h1>
                <p>Ready to explore incredible India? Contact our travel experts for personalized itineraries</p>
                <div className="tours-dv6-subdv1">
                    <div className="tours-contact-info">
                        <h2>Get in Touch</h2>

                        <h4>📞 Phone</h4>
                        <p>+91 98765 43210</p>

                        <h4>💬 WhatsApp</h4>
                        <p>+91 98765 43210 (24/7 Chat Support)</p>

                        <h4>✉️ Email</h4>
                        <p>info@incredibleindiatours.com</p>
                        <p>support@incredibleindiatours.com (Customer Support)</p>

                        <h4>📍 Office</h4>
                        <p>Head Office: Connaught Place, New Delhi - 110001</p>
                        <p>Branch Office: Golden Temple Road, Amritsar, Punjab</p>

                        <h4>🕐 Business Hours</h4>
                        <p>Mon - Sat: 9:00 AM – 7:00 PM</p>
                        <p>Sun: 10:00 AM – 5:00 PM</p>

                        <h4>🚨 Emergency Support</h4>
                        <p>+91 98765 00000 (24x7 Assistance)</p>

                    </div>
                    <div className="tours-quote-form">
                        <h2>Get Custom Quote</h2>
                        <form onSubmit={handleSubmit}>
                            <label htmlFor="fname">Full Name</label>
                            <input type="text" id="fname" name="fname" onChange={(e) => setName(e.target.value)} />

                            <label htmlFor="ph">Phone</label>
                            <input type="number" id="ph" name="phone" onChange={(e) => setPhone(e.target.value)} />

                            <label htmlFor="mail">Email Address</label>
                            <input type="email" id="mail" name="mail" onChange={(e) => setEmail(e.target.value)} />

                            <label htmlFor="area">Preferred Destinations</label>
                            <select id="area" name="area" onChange={(e) => setCity(e.target.value)}>
                                <option value="">Select a city</option>
                                <option value="Delhi">Delhi</option>
                                <option value="Chandigarh">Chandigarh</option>
                                <option value="Amritsar">Amritsar</option>
                                <option value="Varanasi">Varanasi</option>
                            </select>

                            <label htmlFor="person">Number of Travelers</label>
                            <select id="person" name="person" onChange={(e) => setPerson(e.target.value)}>
                                <option value="">Select</option>
                                <option value="1">1 Person</option>
                                <option value="2">2 People</option>
                                <option value="3-5">3-5 People</option>
                                <option value="6+">6+ People</option>
                            </select>

                            <label htmlFor="requirement">Special Requirement</label>
                            <textarea rows="4" onChange={(e) => setMessage(e.target.value)}
                                placeholder="Tell us about your interest, dietery requirement, or specail requests...."></textarea>

                            <p id="error">{error}</p>

                            <button type="submit">Submit Feedback</button>
                        </form>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Feedback
