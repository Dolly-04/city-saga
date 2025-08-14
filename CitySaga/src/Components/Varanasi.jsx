import React from 'react'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import '../Styles/Delhi.css'

function Varanasi() {

  const history=[
    {
      span: "🕊️",
      head: "Ancient Origins",
      para: "Believed to be founded by Lord Shiva, Varanasi has been a center of learning and spirituality for over 3,000 years."
    },
    {
      span: "🚩",
      head: "Medieval Glory",
      para: "Flourished as a hub for scholars, artisans, and religious thinkers. Gyanvapi Mosque and temples mark this era."
    },
    {
      span: "🗳️",
      head: "Colonial Chapter",
      para: "Under British rule, the city saw the rise of new institutions and preserved its religious character."
    },
    {
      span: "🇮🇳",
      head: "Independent India",
      para: "Remains a powerful symbol of India’s religious harmony and heritage. Pilgrims from all over the world come to seek peace."
    },
    {
      span: "🌇",
      head: "Modern Varanasi",
      para: "Blends ancient rituals with growing infrastructure, roads, and tourism, especially around the Kashi Vishwanath Corridor."
    },
    {
      span: "🌍",
      head: "Global Legacy",
      para: "Varanasi is globally recognized as a center for spiritual tourism, attracting seekers, scholars, and historians alike."
    }
  ]

  const places=[
    {
      span: "⛪",
      head: "Kashi Vishwanath Temple",
      para: "One of the 12 Jyotirlingas of Shiva, deeply revered and recently redeveloped with the corridor project.",
      p1: "📍 Vishwanath Gali |",
      p2: "🕒 4:00 AM - 11:00 PM",
      location: "https://www.google.com/maps/search/?api=1&query=Kashi+Vishwanath+Temple+Varanasi"
    },
    {
      span: "🌊",
      head: "Dashashwamedh Ghat",
      para: "Main ghat known for its grand Ganga Aarti ceremony held every evening by the riverbank.",
      p1: "📍 Near Kashi Vishwanath |",
      p2: "🕒 Open 24 Hours",
      location: "https://www.google.com/maps/search/?api=1&query=Dashashwamedh+Ghat+Varanasi"
    },
    {
      span: "🛏️",
      head: "Sarnath",
      para: "Where Lord Buddha delivered his first sermon. Features stupas, museums, and a spiritual atmosphere.",
      p1: "📍 Sarnath |",
      p2: "🕒 6:00 AM - 6:00 PM",
      location: "https://www.google.com/maps/search/?api=1&query=Sarnath+Varanasi"
    },
    {
      span: "🌳",
      head: "Assi Ghat",
      para: "Popular among students and travelers. Yoga, music, and morning rituals add to the charm.",
      p1: "📍 Southern Ghat |",
      p2: "🕒 Early Morning - Night",
      location: "https://www.google.com/maps/search/?api=1&query=Assi+Ghat+Varanasi"
    },
    {
      span: "🕺",
      head: "Tulsi Manas Temple",
      para: "Dedicated to Lord Rama, built at the place where Tulsidas wrote Ramcharitmanas.",
      p1: "📍 Near Durga Kund |",
      p2: "🕒 5:00 AM - 9:00 PM",
      location: "https://www.google.com/maps/search/?api=1&query=Tulsi+Manas+Temple+Varanasi"
    },
    {
      span: "🌿",
      head: "Banaras Hindu University",
      para: "A prestigious educational and cultural institution with a sprawling green campus and Bharat Kala Bhavan Museum.",
      p1: "📍 BHU Campus |",
      p2: "🕒 Varies",
      location: "https://www.google.com/maps/search/?api=1&query=Banaras+Hindu+University+Varanasi"
    }
  ]

  const food=[
    {
      span: "🍢",
      head: "Baati Chokha",
      para: "Rustic dish made with wheat balls, spicy mashed vegetables, and ghee — a local favorite"
    },
    {
      span: "🥣",
      head: "Kachori Sabzi",
      para: "Deep-fried kachoris served with spicy potato curry — perfect for a Varanasi breakfast"
    },
    {
      span: "🥞",
      head: "Malaiyo",
      para: "Delicate winter sweet made with milk froth, saffron, and pistachios — melts in your mouth"
    },
    {
      span: "🍧",
      head: "Banarasi Lassi",
      para: "Thick, sweetened yogurt drink topped with malai and served in earthen pots"
    }
  ]

  const mustTry=[
    {
      span: "🌅",
      head: "Sunrise Boat Ride",
      para: "Experience the serene beauty of the Ganges at dawn, with temples and ghats bathed in golden light"
    },
    {
      span: "🪔",
      head: "Ganga Aarti",
      para: "Witness the mesmerizing evening ritual at Dashashwamedh Ghat, where priests perform a synchronized worship ceremony"
    },
    {
      span: "🧶",
      head: "Silk Weaving Tour",
      para: "Visit local weavers to see the intricate process of making Banarasi silk sarees and handicrafts"
    }
  ]

  const culture=[
    {
      span: "🎼",
      head: "Classical Music",
      para: "Birthplace of renowned musicians like Bismillah Khan and Ravi Shankar — the city hums with ragas"
    },
    {
      span: "🩰",
      head: "Dance & Drama",
      para: "Home to vibrant Kathak performances, Ramleela plays, and cultural storytelling"
    },
    {
      span: "🕯️",
      head: "Festivals",
      para: "Dev Deepawali, Ganga Mahotsav, Holi, and Makar Sankranti bring the city to life with devotion and color"
    },
    {
      span: "📖",
      head: "Spiritual Literature",
      para: "Land of scriptures, saints, and ancient texts like the Rigveda and Buddhist sermons"
    },
    {
      span: "🎨",
      head: "Art & Heritage",
      para: "Museums, miniature paintings, and crafts reflect Varanasi’s artistic legacy"
    },
    {
      span: "🧵",
      head: "Handicrafts",
      para: "Known for silk weaving, wooden toys, and brassware found in bustling local markets"
    }
  ]

  const fact=[
    {
      span: "👥",
      head: "Population",
      para: "1.2 million+ residents"
    },
    {
      span: "📏",
      head: "Area",
      para: "112 square kilometers"
    },
    {
      span: "🗣️",
      head: "Languages",
      para: "Hindi and Bhojpuri are widely spoken"
    },
    {
      span: "🌡️",
      head: "Climate",
      para: "Average temperature is around 26°C"
    }
  ]
  return (
    <>
      <Nav />
      <div className="dv1" >
        <h1>Varanasi</h1>
        <p>The Eternal City – Where Spirituality, Rituals & Culture Converge</p>
        <div className="subdv1">
          <a href="#history">History </a>
          <a href="#famous-places">Famous-Places</a>
          <a href="#food">Food Heaven</a>
          <a href="#cultur">Culture</a>
        </div>
      </div>

      <div className="dv2" id="history">
        <h1>Timeless Heritage</h1>
        <p>One of the world's oldest living cities, Varanasi is a sacred destination with deep religious and cultural
          roots.</p>
        <div className="dv2-subdv1">
          {
            (history && history.map((item,index)=>{
              return(
                <div className="ancient">
                  <span>{item.span}</span>
                  <h2>{item.head}</h2>
                  <p>{item.para}</p>
                </div>
              )
            }))
          }
        </div>
      </div>

      <div className="dv3" id="famous-places">
        <h1>Famous Places</h1>
        <p id="famous-place">Explore Varanasi’s sacred sites and vibrant ghats</p>
        <div className="dv3-subdv1">
          {
            (places && places.map((item,index)=>{
              return(
                <div className="red-fort">
                  <span>{item.span}</span>
                  <h2>{item.head}</h2>
                  <p>{item.para}</p>
                  <p>{item.p1} {item.p2}</p>
                  <a href={item.location} target="_blank" rel="noopener noreferrer">
                    <button>View Location</button>
                  </a>
                </div>
              )
            }))
          }
        </div>
      </div>
      <div className="dv4" id="food">
        <h1>Signature Flavors</h1>
        <p className="food">Varanasi's cuisine is a delightful mix of tradition, devotion, and street-side magic</p>
        <div className="dv4-subdv1">
          {
            (food && food.map((item,index)=>{
              return(
                <div className="chicken">
                  <span>{item.span}</span>
                  <h2>{item.head}</h2>
                  <p>{item.para}</p>
                </div>
              )
            }))
          }
        </div>
      </div>

      <div className="dv5">
        <div className="street-food">
          <h2>Local Favorites</h2>
          <dl>
            <dt>🍛 Kashi Chaat Bhandar</dt>
            <dd>Famous for tamatar chaat, palak chaat, and more spicy delights</dd>
            <dt>🍢 Deena Chat Bhandar</dt>
            <dd>Must-visit for golgappa, tikki, and papdi chaat</dd>
            <dt>☕ Blue Lassi Shop</dt>
            <dd>Iconic for fruity, creamy lassi served in clay cups with dry fruits</dd>
          </dl>
        </div>
        <div className="must-try">
          <h2>Must-Try Experiences</h2>
          {
            (mustTry && mustTry.map((item,index)=>{
              return(
                <div >
                  <span>{item.span}</span>
                  <h2 id="must">{item.head}</h2>
                  <p>{item.para}</p>
                </div>
              )
            }))
          }
        </div>
      </div>

      <div className="dv6" id="cultur">
        <h1>Cultural Spirit</h1>
        <p id="culture">Varanasi is a living museum of spirituality, art, music, and timeless traditions</p>
        <div className="dv6-subdv1">
          {
            (culture && culture.map((item,index)=>{
              return(
                <div>
                  <span>{item.span}</span>
                  <h2>{item.head}</h2>
                  <p>{item.para}</p>
                </div>
              )
            }))
          }
            
        </div>
      </div>

      <div className="dv7">
        <h3>Quick Facts</h3>
        <p>Essential details about Varanasi — the oldest living city</p>
        <div className="dv7-subdv1">
          {
            (fact && fact.map((item,index)=>{
              return(
                <div>
                  <span>{item.span}</span>
                  <h2>{item.head}</h2>
                  <p>{item.para}</p>
                </div>
              )
            }))
          }
        </div>
        <div className="dv7-subdv2">
          <div>
            <h2>🛫 Transportation</h2>
            <ul>
              <li>Lal Bahadur Shastri International Airport</li>
              <li>Varanasi Junction Railway Station</li>
              <li>Boats, auto-rickshaws & e-rickshaws</li>
            </ul>
          </div>
          <div>
            <h2>🌤️ Climate</h2>
            <ul>
              <li>Hot summers (Apr–Jun)</li>
              <li>Monsoon rains (Jul–Sep)</li>
              <li>Cool winters (Oct–Feb)</li>
              <li>Best time: Oct–Mar</li>
            </ul>
          </div>
          <div>
            <h2>🏛️ Government</h2>
            <ul>
              <li>Municipal Corporation of Varanasi</li>
              <li>District headquarters of Varanasi district</li>
              <li>Parliamentary constituency of PM Narendra Modi</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  
  )
}

export default Varanasi
