import React from 'react'
import '../Styles/Tours.css'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'

function Tours() {

  const cities = [
    {
      name: "Delhi",
      emoji: "🏛️",
      description: "Explore India's majestic capital where ancient Mughal monuments stand alongside modern marvels. Walk through history in Old Delhi's narrow lanes and experience the grandeur of New Delhi's wide boulevards.",
      duration: "3-5 Days",
      transport: "All Transport",
      rating: "★★★★★"
    },
    {
      name: "Chandigarh",
      emoji: "🏙️",
      description: "India's first planned city designed by Le Corbusier. Experience perfect urban planning, stunning architecture, and beautiful gardens in this modern marvel that showcases India's progressive vision.",
      duration: "2-3 Days",
      transport: "City Tours",
      rating: "★★★★"
    },
    {
      name: "Amritsar",
      emoji: "🕌",
      description: "Home to the magnificent Golden Temple, the spiritual heart of Sikhism. Experience divine serenity, participate in langar (community kitchen), and witness the vibrant Punjabi culture and hospitality.",
      duration: "2-4 Days",
      transport: "Spiritual",
      rating: "★★★"
    },
    {
      name: "Varanasi",
      emoji: "🛶",
      description: "One of the world's oldest cities and India's spiritual capital. Witness ancient rituals on the sacred Ganges, experience mystical evening aarti ceremonies, and feel the eternal pulse of this holy city.",
      duration: "3-5 Days",
      transport: "Boat Tours",
      rating: "★★★★★"
    }
  ]

  const packages = [
    {
      emoji: "👑",
      name: "Heritage Explorer",
      price: "₹19,999",
      validity: "per person • 7 Days",
      f1: "Delhi (3 days) - Mughal monuments & heritage walks",
      f2: "Chandigarh (2 days)-Modern architecture tour",
      f3: "Amritsar (2 days) - Golden Temple experience",
      f4: "Luxury accommodation & private transport",
      f5: "Expert heritage guides & all meals"
    },
    {
      emoji: "🕉️",
      name: "Spiritual Odyssey",
      price: "₹16,999",
      validity: "per person • 8 Days",
      f1: "Amritsar (3 days) - Golden Temple & Sikh culture",
      f2: "Varanasi (5 days) - Ganges rituals & temples",
      f3: "Daily boat rides & aarti ceremonies",
      f4: "Spiritual guide & meditation sessions",
      f5: "Yoga classes & traditional ceremonies"
    },
    {
      emoji: "🌟",
      name: "Grand India Circuit",
      price: "₹28,999",
      validity: "per person • 12 Days",
      f1: "All 4 cities with extended exploration",
      f2: "Luxury heritage hotels & palaces",
      f3: "Private guide & photographer",
      f4: "Culinary experiences & cooking classes",
      f5: "Cultural performances & local interactions with many people"
    }
  ]

  const services = [
    {
      emoji: "✈️",
      name: "Flight Booking",
      description: "Book domestic flights and train tickets with best prices and convenient timings to all destinations.",
      f1: " Domestic flight bookings",
      f2: " Train reservations (AC/Non-AC)",
      f3: " Airport/station transfers",
      location: "https://www.cleartrip.com/flights",
    },
    {
      emoji: "🚗",
      name: "Transportation",
      description: "Comfortable transportation with experienced drivers who know local routes and attractions.",
      f1: " AC cars & tempo travelers",
      f2: " Experienced local drivers",
      f3: " Flexible itineraries",
      location: "https://www.rapido.bike"
    },
    {
      emoji: "🚆",
      name: "Train Travel Experiences",
      description: "Discover the charm of Indian railways with scenic journeys, travel tips, and booking assistance.",
      f1: "Popular train routes",
      f2: "Train travel tips",
      f3: "Online booking guidance",
      location: "https://www.irctc.co.in/"  
    },
    {
      emoji: "🚌",
      name: "Bus Travel Information",
      description: "Convenient and budget-friendly bus services connecting cities and local destinations across India.",
      f1: "City bus routes & schedules",
      f2: "Intercity & interstate bus services",
      f3: "Online booking and ticketing info",
      location: "https://www.redbus.in/"
    }
  ]

  const stories = [
    {
      rating: "★★★★★",
      review: "The Golden Temple experience in Amritsar was absolutely divine! Our guide explained the history beautifully. The langar experience was humbling and the entire trip was spiritually enriching.",
      emoji: "👩",
      name: "Priya Sharma",
      location: "Mumbai, India"
    },
    {
      rating: "★★★",
      review: "Varanasi boat ride at sunrise was magical! The evening aarti ceremony  gave me goosebumps. Our guide's knowledge about rituals and traditions made this the most spiritual journey of my life.",
      emoji: "👨",
      name: "James Wilson",
      location: "London, UK"
    },
    {
      rating: "★★★★",
      review: "Delhi's heritage tour was fantastic! Red Fort, Jama Masjid, and  food tour in Old Delhi were highlights. Chandigarh's Rock Garden was unique. Perfectly organized throughout! Amazing Experience!",
      emoji: "👩",
      name: "Sarah Johnson",
      location: "Sydney, Australia"
    }
  ]
  return (
    <>
      <Nav />
      <div className="tours">
        <div className="tours-dv1">
          <h1>Discover Incredible <br />India</h1>
          <p>Journey through the heart of India's most captivating cities - Delhi, Chandigarh, Amritsar, and Varanasi.<br />
            Experience the perfect blend of ancient heritage, spiritual wisdom, and cultural diversity.
          </p>
          {/* <form className="tours-form1">
            <label htmlFor="destiny">Choose Destination</label>
            <select id="destiny" name="destiny">
              <option value="select city">Select City</option>
              <option value="delhi">Delhi-Heritage Capital</option>
              <option value="chandigarh">Chandigarh-City Beautiful</option>
              <option value="amritsar">Amritsar-Golden Temple</option>
              <option value="varanasi">Varanasi-Holy City</option>
              <option value="multi">Multi-City Package</option>
            </select>

            <label htmlFor="travel-date">Travel Date</label>
            <input type="date" id="travel-date" required />

            <label htmlFor="duration">Duration</label>
            <select id="duration" name="duration">
              <option value="3-4">3-4 Days</option>
              <option value="5-7">5-7 Days</option>
              <option value="8-10">8-10 Days</option>
              <option value="10+">10+ Days</option>
            </select>

            <label htmlFor="travelers">Travelers</label>
            <select id="travelers" name="travelers">
              <option value="1 ">1 Person</option>
              <option value="2">2 People</option>
              <option value="family">Family (3-5)</option>
              <option value="group">Group (6+)</option>
            </select>

            <button>Find Perfect Tour</button>
          </form> */}
        </div>
        <div className="tours-dv2">
          <h1>Explore Four Incredible Cities</h1>
          <p>Each city offers a unique glimpse into India's rich tapestry of culture,<br /> history, and spirituality
          </p>
          <div className="tours-dv2-subdv1">
            <div className="tours-four-cities">
              {
                (cities && cities.map((item, index) => {
                  return (
                    <div className="tours-four-cities-sub1" id="delhi">
                      <span>{item.emoji}</span>
                      <div className="tours-four-cities-sub2">
                        <div>
                          <h2>{item.name}</h2>
                          <h3>{item.rating}</h3>
                        </div>
                        <p>{item.description}</p>
                        <div>
                          <span>📅 {item.duration} <br/> 🚗 {item.transport}</span>
                          {/* <a href={`${item.name}.html`} id="visit">Explore {item.name}</a> */}
                        </div>
                      </div>
                    </div>
                  )
                }))
              }
            </div>
          </div>
        </div>
        <div className="tours-dv3">
          <h1>Curated Tour Package</h1>
          <p>Thoughtfully designed journeys combining multiple destinations for<br /> the ultimate Indian experience
          </p>
          <h2>Suggested Trips</h2>
          <div className="tours-dv3-subdv1">
            {
              (packages && packages.map((item, index) => {
                return (
                  <div className="tours-package" >
                    <span id="popular">{item.emoji}</span>
                    <h2>{item.name}</h2>
                    <h3>{item.price} </h3>
                    <span>{item.validity}</span>
                    <ul>
                      <li>{item.f1}</li>
                      <li>{item.f2}</li>
                      <li>{item.f3}</li>
                      <li>{item.f4}</li>
                      <li>{item.f5}</li>
                    </ul>
                    {/* <button>Book Now</button> */}
                  </div>
                )
              }))
            }
          </div>
        </div>
        <div className="tours-dv4">
          <h1>Our Services</h1>
          <p>Comprehensive travel services to ensure your Indian adventure is<br /> comfortable and unforgettable</p>
          <div className="tours-dv4-subdv1">
            {
              (services && services.map((item, index) => {
                return (
                  <div id="flight">
                    <span>{item.emoji}</span>
                    <h2>{item.name}</h2>
                    <p>{item.description}</p>
                    <ul>
                      <li>{item.f1}</li>
                      <li>{item.f2}</li>
                      <li>{item.f3}</li>
                    </ul>
                    <a href={item.location} target="_blank" rel="noopener noreferrer">
                    <button>Book now</button>
                  </a>
                  </div>
                )
              }))
            }
          </div>
        </div>
        <div className="tours-dv5">
          <h1>Traveller Stories</h1>
          <p>Discover what makes our Indian journeys truly unforgettable</p>
          <div className="tours-dv5-subdv1">
            {
              (stories && stories.map((item, index) => {
                return (
                  <div className="tours-stories">
                    <span>{item.emoji}</span>
                    <h2>{item.name}</h2>
                    <h3>{item.location}</h3>
                    <p>{item.review}</p>
                    <h4>{item.rating}</h4>
                  </div>
                )
              }))
            }
          </div>
        </div>
      </div>
      <Footer />
    </>

  )
}

export default Tours
