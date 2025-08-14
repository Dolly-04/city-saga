import React from 'react'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import '../Styles/Delhi.css'

function Amritsar() {
  const history = [
    {
      span: "🛕",
      head: "Spiritual Roots",
      para: "Home to Harmandir Sahib (Golden Temple), the holiest site in Sikhism. The sacred Amrit Sarovar surrounds it."
    },
    {
      span: "🏰",
      head: "Sikh Empire",
      para: "Capital of Maharaja Ranjit Singh’s empire. The city flourished with art, architecture, and military strength."
    },
    {
      span: "🎖️",
      head: "Colonial Struggles",
      para: "The tragic Jallianwala Bagh massacre in 1919 became a turning point in India’s freedom movement."
    },
    {
      span: "🇮🇳",
      head: "Post-Independence",
      para: "Amritsar became a symbol of resilience after Partition, continuing to be a spiritual and cultural capital."
    },
    {
      span: "🏙️",
      head: "Modern Amritsar",
      para: "Today, a bustling city with rich traditions, warm hospitality, and growing infrastructure."
    },
    {
      span: "🌐",
      head: "Global Reverence",
      para: "Golden Temple attracts millions annually, making Amritsar a renowned global pilgrimage destination."
    }
  ]

  const places = [
    {
      span: "🌟",
      head: "Golden Temple",
      para: "The holiest Sikh shrine. Known for its stunning golden dome and peaceful spiritual aura.",
      p1: "📍 Golden Temple Rd |",
      p2: "🕐 Open 24 Hours",
      location: "https://www.google.com/maps/search/?api=1&query=Golden+Temple+Amritsar"
    },
    {
      span: "🩸",
      head: "Jallianwala Bagh",
      para: "Memorial park commemorating the tragic 1919 massacre. A place of remembrance and honor.",
      p1: "📍 Near Golden Temple |",
      p2: "🕐 6:30 AM - 7:30 PM",
      location: "https://www.google.com/maps/search/?api=1&query=Jallianwala+Bagh+Amritsar"
    },
    {
      span: "🇮🇳",
      head: "Wagah Border",
      para: "Famous for the daily Beating Retreat ceremony between India and Pakistan. Patriotic energy at its peak.",
      p1: "📍 Attari |",
      p2: "🕐 Ceremony at Sunset",
      location: "https://www.google.com/maps/search/?api=1&query=Wagah+Border+Amritsar"
    },
    {
      span: "🪔",
      head: "Durgiana Temple",
      para: "Often called the 'Silver Temple', it reflects similar architecture to the Golden Temple but is dedicated to Hindu deities.",
      p1: "📍 Hathi Gate |",
      p2: "🕐 6:00 AM - 10:00 PM",
      location: "https://www.google.com/maps/search/?api=1&query=Durgiana+Temple+Amritsar"
    },
    {
      span: "📜",
      head: "Maharaja Ranjit Singh Museum",
      para: "Displays artifacts, paintings, and weapons from the era of the great Sikh emperor.",
      p1: "📍 Company Bagh |",
      p2: "🕐 10:00 AM - 5:00 PM",
      location: "https://www.google.com/maps/search/?api=1&query=Maharaja+Ranjit+Singh+Museum+Amritsar"
    },
    {
      span: "🛍️",
      head: "Hall Bazaar",
      para: "Traditional shopping hub offering phulkari embroidery, juttis, spices, and souvenirs.",
      p1: "📍 Hall Bazar |",
      p2: "🕐 10:00 AM - 9:00 PM",
      location: "https://www.google.com/maps/search/?api=1&query=Hall+Bazaar+Amritsar"
    }
  ]

  const food = [
    {
      span: "🍗",
      head: "Amritsari Fish",
      para: "Spicy, fried fish coated with a tangy gram flour batter. A must-try for seafood lovers."
    },
    {
      span: "🍲",
      head: "Langar Food",
      para: "Free meals at the Golden Temple – simple, soulful, and delicious. Experience the spirit of community service."
    },
    {
      span: "🥘",
      head: "Chole Kulche",
      para: "Soft kulchas stuffed with potato or paneer served with spicy chole. A popular street food delight."
    },
    {
      span: "🍧",
      head: "Lassi",
      para: "Thick and creamy yogurt drink topped with malai and nuts. Perfect to beat the heat."
    }
  ]

  const mustTry = [
    {
      span: "🌅",
      head: "Golden Temple at Dawn",
      para: "Experience the serene beauty of the Golden Temple bathed in morning light."
    },
    {
      span: "🎇",
      head: "Night Illumination",
      para: "Witness the Golden Temple beautifully lit up at night, creating a magical atmosphere."
    },
    {
      span: "🧳",
      head: "Local Shopping",
      para: "Explore Hall Bazaar for traditional juttis, wooden toys, and phulkari work."
    }
  ]

  const culture = [
    {
      span: "🎤",
      head: "Folk Music",
      para: "Punjabi folk songs, dhol beats, and Bhangra define Amritsar's energetic vibe."
    },
    {
      span: "🕺",
      head: "Dance & Drama",
      para: "Stage performances and festive Bhangra/Giddha mark every celebration."
    },
    {
      span: "🪔",
      head: "Festivals",
      para: "Baisakhi, Diwali, and Gurpurab are celebrated with massive processions and langars."
    },
    {
      span: "📚",
      head: "Literature",
      para: "Strong tradition of Sikh literature, poetry, and Gurbani kirtan."
    },
    {
      span: "🎨",
      head: "Museums & Art",
      para: "Partition Museum, Maharaja Museum, and cultural galleries preserve rich stories."
    },
    {
      span: "🛍️",
      head: "Markets",
      para: "Shop for woollens, handicrafts, sweets, and traditional wear in bustling streets."
    }
  ]

  const facts = [
    {
      span: "👥",
      head: "1.1M+",
      para: "Population"
    },
    {
      span: "📏",
      head: "170",
      para: "Area (sq km)"
    },
    {
      span: "🗣️",
      head: "Punjabi",
      para: "Official Language"
    },
    {
      span: "🌡️",
      head: "24°C",
      para: "Avg Temperature"
    }
  ]
  return (
    <>
      <Nav />
      <div className="dv1">
        <h1>Amritsar</h1>
        <p>The Spiritual Soul of Punjab – Where Heritage, Faith & Flavor Meet</p>
        <div className="subdv1">
          <a href="#history">Archtectural Heritage</a>
          <a href="#famous-places">Famous Places</a>
          <a href="#food">Food Heaven</a>
          <a href="#cultur">Culture </a>
        </div>
      </div>

      <div className="dv2" id="history">
        <h1>Historical Legacy</h1>
        <p>Founded in 1577 by Guru Ram Das, Amritsar is a spiritual and cultural nucleus of Sikhism and Punjab’s vibrant
          history.</p>
        <div className="dv2-subdv1">
          {
            (history && history.map((item, index) => {
              return (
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
        <p id="famous-place">Experience the sacred and historic landmarks that define Amritsar</p>
        <div className="dv3-subdv1">
          {
            (places && places.map((item, index) => {
              return (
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
        <p className="food">Amritsar’s cuisine is bold, flavorful, and heartwarming – a paradise for foodies</p>
        <div className="dv4-subdv1">
          {
            (food && food.map((item, index) => {
              return (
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
            <dt>🥣 Kesar Da Dhaba</dt>
            <dd>Legendary place for dal makhani and parathas</dd>
            <dt>🍢 Bharawan Da Dhaba</dt>
            <dd>Pure vegetarian Punjabi meals with tradition</dd>
            <dt>🫖 Giani Tea Stall</dt>
            <dd>Hot chai and samosas loved by locals and tourists</dd>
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
        <p id="culture">Amritsar breathes history, music, and devotion — an emotional and cultural journey</p>
        <div className="dv6-subdv1">
          {
            (culture && culture.map((item, index) => {
              return (
                <div className="culture">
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
        <p>Get to know Amritsar in a nutshell</p>
        <div className="dv7-subdv1">
          {
            (facts && facts.map((item, index) => {
              return (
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
              <li>Sri Guru Ram Dass Jee Intl Airport</li>
              <li>Amritsar Railway Station</li>
              <li>Auto-rickshaws & e-rickshaws</li>
            </ul>
          </div>
          <div>
            <h2>🌦️ Climate</h2>
            <ul>
              <li>Hot summers (Apr–Jun)</li>
              <li>Monsoons (Jul–Sep)</li>
              <li>Chilly winters (Dec–Feb)</li>
              <li>Best time: Oct–Mar</li>
            </ul>
          </div>
          <div>
            <h2>🏛️ Government</h2>
            <ul>
              <li>Municipal Corporation</li>
              <li>District Headquarters</li>
              <li>Part of Punjab Legislative Assembly</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Amritsar
