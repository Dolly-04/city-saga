import React from 'react'
import '../Styles/Food.css'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'

function Food() {

  const flavors = [
    {
      head: "4",
      sub: "Featured Cities"
    },
    {
      head: "50+",
      sub: "Signature Dishes"
    },
    {
      head: "1000+",
      sub: "Years of Tradition"
    }
  ]

  const destination = [
    {
      emoji: "🏛️",
      city: "Delhi",
      description: "Mughlai & Street Food Capital",
      details: "Delhi's food scene is a magnificent blend of Mughlai royal cuisine and vibrant street food culture. From the aromatic biryanis to the bustling food markets of Chandni Chowk, Delhi offers an incredible variety of flavors that represent India's culinary diversity.",
      head: "🍽️ Signature Dishes",
      dish1: "🍛 Biryani",
      dish2: "🥘 Butter Chicken",
      dish3: "🌮 Chole Bhature",
      dish4: "🍢 Kebabs",
      dish5: "🥟 Paranthas",
      dish6: "🍜 Chaat",
      experience: "🛍️ Food Experience",
      experienceDetails: "Visit Chandni Chowk for authentic street food, explore Karim's for Mughlai cuisine, and enjoy the famous paranthas at Paranthe Wali Gali.",
      location: "https://www.google.com/maps/place/Chandni+Chowk,+Delhi/@28.6572,77.2241,15z/data=!4m5!3m4!1s0x390ce2f8b6c7d9a3:0x5e8f6c7b8c8b8b8!8m2!3d28.6572!4d77.2241"
    },
    {
      emoji: "🏙️",
      city: "Chandigarh",
      description: "Modern Punjabi Cuisine",
      details: "Chandigarh represents modern Punjabi cuisine with a contemporary twist. The city's planned layout extends to its food culture, offering clean, well-organized restaurants serving authentic Punjabi dishes alongside international cuisines in a modern setting.",
      head: "🍽️ Signature Dishes",
      dish1: "🥘 Dal Makhani",
      dish2: "🍖 Tandoori Chicken",
      dish3: "🫓 Naan & Kulcha",
      dish4: "🥛 Lassi",
      dish5: "🍰 Kulfi",
      dish6: "🌽 Makki Roti",
      experience: "🏪 Food Experience",
      experienceDetails: "Enjoy modern restaurants in Sector 17, visit local dhabas for authentic Punjabi flavors, and try the famous kulfi at traditional sweet shops.",
      location: "https://www.google.com/maps/place/Sector+17,+Chandigarh/@30.7333,76.7794,15z/data=!4m5!3m4!1s0x390fe8f8b6c7d9a3:0x5e8f6c7b8c8b8b8!8m2!3d30.7333!4d76.7794"
    },
    {
      emoji: "🕌",
      city: "Amritsar",
      description: "Authentic Punjabi Heritage",
      details: "Amritsar is the heart of authentic Punjabi cuisine, where traditional recipes have been preserved for generations. The city is famous for its hearty, flavorful dishes and the sacred langar at Golden Temple, serving free meals to thousands daily.",
      head: "🍽️ Signature Dishes",
      dish1: "🐟 Amritsari Fish",
      dish2: "🫓 Kulcha",
      dish3: "🍽️ Langar",
      dish4: "🥛 Punjabi Lassi",
      dish5: "🍖 Mutton Curry",
      dish6: "🧈 Makhan Fish",
      experience: "🙏 Food Experience",
      experienceDetails: "Experience the sacred langar at Golden Temple, try famous Amritsari kulcha, and visit local dhabas for authentic Punjabi hospitality.",
      location: "https://www.google.com/maps/place/Lawrence+Road,+Amritsar,+Punjab+143001/@31.6450406,74.8746811,17z/data=!3m1!4b1!4m6!3m5!1s0x3919635867f9480b:0x8797a2306e525812!8m2!3d31.6450406!4d74.877256!16s%2Fg%2F1hc1pgqnr?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D"  
    },
    {
      emoji: "🛶",
      city: "Varanasi",
      description: "Ancient Street Food Culture",
      details: "Varanasi offers one of India's oldest and most diverse street food cultures. The narrow lanes of this ancient city are filled with traditional food vendors serving recipes that have been perfected over centuries, creating unique flavors found nowhere else.",
      head: "🍽️ Signature Dishes",
      dish1: "🥟 Kachori",
      dish2: "🍜 Chaat",
      dish3: "🥛 Thandai",
      dish4: "🍰 Malaiyo",
      dish5: "🫖 Banarasi Paan",
      dish6: "🍛 Baati Chokha",
      experience: "🏛️ Food Experience",
      experienceDetails: "Explore the ancient food lanes, try traditional sweets at century-old shops, and experience the famous Banarasi paan culture.",
      location: "https://www.google.com/maps/place/Godowlia,+Varanasi,+Uttar+Pradesh+221001/@25.3096158,83.006504,17z/data=!3m1!4b1!4m6!3m5!1s0x398e2e1dd92f9889:0xa61275607925c1fc!8m2!3d25.3100747!4d83.0096485!16s%2Fg%2F11c1m_vl0s?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D"
    }
  ]

  const categories = [
    {
      emoji: "🍜",
      title: "Street Food",
      description: "Authentic local flavors from bustling street vendors and traditional food stalls that capture the essence of each city."
    },
    {
      emoji: "🏛️",
      title: "Traditional Cuisine",
      description: "Time-honored recipes passed down through generations, representing the cultural heritage of each region."
    },
    {
      emoji: "🍰",
      title: "Sweets & Desserts",
      description: "Delightful traditional sweets and modern desserts that celebrate festivals and special occasions."
    },
    {
      emoji: "🥛",
      title: "Beverages",
      description: "Refreshing drinks from creamy lassi to spiced chai, perfect for India's diverse climate and occasions."
    },
    {
      emoji: "🌶️",
      title: "Spices & Flavors",
      description: "Rich blend of aromatic spices and unique flavor combinations that make Indian cuisine distinctive."
    },
    {
      emoji: "🍽️",
      title: "Fine Dining",
      description: "Upscale restaurants offering refined versions of traditional dishes with modern presentation and ambiance."
    }
  ]

  const explore = [
    {
      title: "Spice Levels",
      description: "Start with mild spice levels and gradually work your way up. Don't hesitate to ask vendors about spice intensity before ordering."
    },
    {
      title: "Best Times",
      description: "Visit street food areas during evening hours (5-8 PM) when food is freshest and the atmosphere is most vibrant."
    },
    {
      title: "Stay Hydrated",
      description: "Drink plenty of water and try traditional beverages like lassi or nimbu paani to stay refreshed while exploring."
    },
    {
      title: "Choose Wisely",
      description: "Look for busy stalls with high turnover - fresh food and local crowds are good indicators of quality and safety."
    },
    {
      title: "Local Recommendations",
      description: "Ask locals for their favorite food spots. They often know hidden gems that aren't in guidebooks."
    },
    {
      title: "Carry Cash",
      description: "Many street vendors and traditional eateries prefer cash payments, so keep small denominations handy."
    }
  ]
  return (
    <>
      <Nav />
      <div className="food-dv1">
        <h1>Food Explorer</h1>
        <p>Discover the Culinary Heritage of Indian Cities</p>
        <ul>
          <li>Delhi</li>
          <li>Chandigarh</li>
          <li>Amritsar</li>
          <li>Varanasi</li>
        </ul>
      </div>
      <div className="food-dv2">
        <div className="food-dv2-subdv1">
          <h2>Taste the Flavors of India</h2>
          <p>Embark on a delicious culinary journey through four incredible Indian cities, each offering unique
            flavors, traditional recipes, and unforgettable food experiences. From street food to royal cuisines,
            discover the rich gastronomic heritage that makes Indian food culture so diverse and beloved worldwide.
          </p>
          <div>
            {
              (flavors && flavors.map((item, index) => {
                return (
                  <div>
                    <h3>{item.head}</h3>
                    <p>{item.sub}</p>
                  </div>
                )
              }))
            }
          </div>
        </div>
      </div>
      <div className="food-dv3">
        <h1>Culinary Destinations</h1>
        <p>Explore the unique food culture and signature dishes of each city</p>
        <div className="food-dv3-subdv1">
          {
            (destination && destination.map((item, index) => {
              return (
                <div>
                  <div>
                    <span>{item.emoji}</span>
                  </div>
                  <div>
                    <h2>{item.city}</h2>
                    <p>{item.description}</p>
                    <p>{item.details}</p>
                    <h3>{item.head}</h3>
                    <ul>
                      <li>{item.dish1}</li>
                      <li>{item.dish2}</li>
                      <li>{item.dish3}</li>
                      <li>{item.dish4}</li>
                      <li>{item.dish5}</li>
                      <li>{item.dish6}</li>
                    </ul>
                    <h4>{item.experience}</h4>
                    <p>{item.experienceDetails}</p>
                    <a href={item.location} target="_blank" rel="noopener noreferrer">
                      <button>View Location</button>
                    </a>
                  </div>
                </div>
              )
            }))
          }
        </div>
      </div>
      <div className="food-dv4">
        <h1>Food Categories</h1>
        <p>Discover different types of culinary experiences across all cities
        </p>
        <div className="food-dv4-subdv1">
          {
            (categories && categories.map((item, index) => {
              return (
                <div>
                  <span>{item.emoji}</span>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              )
            }))
          }
        </div>
      </div>
      <div className="food-dv5">
        <h1>Food Explore Cities</h1>
        <p>Essential advice for enjoying the best culinary experiences
        </p>
        <div className="food-dv5-subdv1">
          {
            (explore && explore.map((item, index) => {
              return (
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              )
            }))
          }
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Food
