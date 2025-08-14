import React from 'react'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import '../Styles/Delhi.css'

function Chandigarh() {
  const history = [
    {
      span: "🏛️",
      head: "Foundation",
      para: "Established in the 1950s to serve as the capital of Punjab and Haryana. Known for its grid layout and organized sectors."
    },
    {
      span: "🏗️",
      head: "Design",
      para: "Masterplanned by Le Corbusier with emphasis on open spaces, architecture, and civic amenities — a first of its kind in India."
    },
    {
      span: "🗂️",
      head: "Administrative City",
      para: "Though developed post-British rule, it carries administrative significance being the shared capital of Punjab & Haryana."
    },
    {
      span: "🇮🇳",
      head: "Post-Independence Symbol",
      para: "Chandigarh represents the aspirations of a young India. A model city for urban planning and progress."
    },
    {
      span: "🏙️",
      head: "Modern City",
      para: "Clean, green, and organized. Offers high quality of life and infrastructure, with a focus on sustainability."
    },
    {
      span: "🌏",
      head: "Global Influence",
      para: "Featured in global architecture and planning textbooks. A UNESCO-recognized site for modernist urbanism."
    }
  ]

  const places = [
    {
      span: "🌳",
      head: "Rock Garden",
      para: "A creative space built from industrial waste by Nek Chand. Full of sculptures and waterfalls.",
      p1: "📍 Sector 1 |",
      p2: "🕐 9:00 AM - 7:00 PM",
      location:"https://www.google.com/maps/search/?api=1&query=Rock+Garden+Chandigarh"
    },
    {
      span: "🚣",
      head: "Sukhna Lake",
      para: "A peaceful man-made lake for boating, walking, and leisure with a stunning sunset view.",
      p1: "📍 Sector 1 |",
      p2: "🕐 5:00 AM - 9:00 PM",
      location:"https://www.google.com/maps/search/?api=1&query=Sukhna+Lake+Chandigarh"
    },
    {
      span: "🏛️",
      head: "Capitol Complex",
      para: "A UNESCO World Heritage Site designed by Le Corbusier. Houses government buildings and the Open Hand Monument.",
      p1: "📍 Sector 1 |",
      p2: "🕐 Guided Tour Only",
      location:"https://www.google.com/maps/search/?api=1&query=Capitol+Complex+Chandigarh"
    },
    {
      span: "🏞️",
      head: "Rose Garden",
      para: "Asia’s largest rose garden with thousands of varieties. Hosts the annual Rose Festival.",
      p1: "📍 Sector 16 |",
      p2: "🕐 6:00 AM - 8:00 PM",
      location:"https://www.google.com/maps/search/?api=1&query=Rose+Garden+Chandigarh"
    },
    {
      span: "🧵",
      head: "Government Museum",
      para: "Displays Gandharan sculptures, miniatures, and contemporary art — a treasure of historical artifacts.",
      p1: "📍 Sector 10 |",
      p2: "🕐 10:00 AM - 4:30 PM",
      location:"https://www.google.com/maps/search/?api=1&query=Government+Museum+Chandigarh"
    },
    {
      span: "🛍️",
      head: "Elante Mall",
      para: "One of North India’s biggest malls for shopping, dining, and entertainment.",
      p1: "📍 Industrial Area |",
      p2: "🕐 11:00 AM - 10:00 PM",
      location:"https://www.google.com/maps/search/?api=1&query=Elante+Mall+Chandigarh"
    }
  ]

  const food = [
    {
      span: "🍗",
      head: "Butter Chicken",
      para: "Rich and creamy chicken curry, a Punjabi classic loved across the city"
    },
    {
      span: "🍛",
      head: "Amritsari Kulcha",
      para: "Stuffed bread served with spicy chole and tangy chutney"
    },
    {
      span: "🥙",
      head: "Chole Bhature",
      para: "Deep-fried bread with spicy chickpeas, a local favorite for breakfast"
    },
    {
      span: "🍦",
      head: "Falooda Kulfi",
      para: "Sweet frozen dessert served with vermicelli and rose syrup"
    }
  ]

  const mustTry = [
    {
      span: "🌄",
      head: "Morning Walk",
      para: "Start your day with a jog along Sukhna Lake with a hot tea break"
    },
    {
      span: "🌆",
      head: "Evening Market",
      para: "Stroll through Sector 17 and enjoy local snacks and street performers"
    },
    {
      span: "🌃",
      head: "Night view",
      para: "End with dinner at a rooftop restaurant in Sector 26 or Elante Mall"
    },
  ]

  const culture = [
    {
      span: "🎭",
      head: "Art & Theater",
      para: "Frequent events at Tagore Theatre and Alliance Française, showcasing local and international talent"
    },
    {
      span: "🎵",
      head: "Music & Dance",
      para: "Live performances, music schools, and vibrant dance festivals like Chandigarh Carnival"
    },
    {
      span: "🎉",
      head: "Festivals",
      para: "Celebrates Baisakhi, Diwali, Christmas, and Teej with joy and cultural programs"
    },
    {
      span: "📚",
      head: "Literature",
      para: "Hosts book fairs, poetry meets, and literary festivals in colleges and open spaces"
    },
    {
      span: "🖼️",
      head: "Museums",
      para: "Art Museum, Architecture Museum, and Natural History Museum offer rich insights"
    },
    {
      span: "🛍️",
      head: "Shopping",
      para: "From Sector 17 markets to high-end Elante Mall, Chandigarh is a shopping delight"
    }
  ]

  const facts = [
    {
      span: "👥",
      head: "1.2M+",
      para: "Population"
    },
    {
      span: "📏",
      head: "114",
      para: "Area (sq km)"
    },
    {
      span: "🗣️",
      head: "Hindi & Punjabi",
      para: "Languages"
    },
    {
      span: "🌡️",
      head: "22°C",
      para: "Average Temperature"
    }
  ]

  const foot = [
    {
      head: "🚇 Transportation",
      con1: "Extensive bus service",
      con2: "Chandigarh Railway Station",
      con3: "Chandigarh International Airport",
      con4: "Auto-rickshaws & cabs"
    },
    {
      head: "🌿 Climate",
      con1: "Hot summers (Apr–Jun)",
      con2: "Monsoon (Jul–Sep)",
      con3: "Mild winters (Oct–Feb)",
      con4: "Best time: Oct–Mar"
    },
    {
      head: "🏛️ Government",
      con1: "Union Territory",
      con2: "Capital of Punjab & Haryana",
      con3: "Chandigarh Administration",
      con4: "High Court & Civil Secretariat"
    }
  ]
  return (
    <>
      <Nav />
      <div class="dv1">
        <h1>Chandigarh</h1>
        <p>The City Beautiful - A Perfect Blend of Nature, Architecture & Culture</p>
        <div class="subdv1">
          <a href="#history">Architectural Heritage</a>
          <a href="#famous-places">Famous places</a>
          <a href="#food">Food Heaven</a>
          <a href="#cultur">Culture</a>
        </div>
      </div>
      <div className="dv2" id="history">
        <h1>Architectural Heritage</h1>
        <p>Chandigarh, India’s first planned city post-independence, was designed by the French architect Le Corbusier. It's
          a symbol of modern urban planning.</p>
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
        <p id="famous-place">Explore the iconic landmarks that define the spirit of Chandigarh</p>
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
        <h1>Culinary Delights</h1>
        <p className="food">Chandigarh is a paradise for food lovers — blending Punjabi zest with urban café culture</p>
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

      <div className="dv5" >
        <div className="street-food">
          <h2>Street Food Heaven</h2>
          <dl>
            <dt>🍢 Sector 17 Plaza</dt>
            <dd>Main commercial center with fast food, snacks, and street stalls</dd>
            <dt>🍧 Pal Dhaba</dt>
            <dd>Classic Punjabi thali and butter chicken</dd>
            <dt>☕ Indian Coffee House</dt>
            <dd>Retro café experience with budget-friendly meals</dd>
          </dl>
        </div>
        <div className="must-try">
          <h2>Must-Try Experience</h2>
          {
            (mustTry && mustTry.map((item, index) => {
              return (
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
        <h1>Culture & Lifestyle</h1>
        <p id="culture">From classical music and modern theater to vibrant shopping and art exhibitions — Chandigarh has it
          all</p>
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
        <p>Essential details about Chandigarh at a glance</p>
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
          {
            (foot && foot.map((item, index) => {
              return (
                <div>
                  <h2>{item.head}</h2>
                  <ul>
                    <li>{item.con1}</li>
                    <li>{item.con2}</li>
                    <li>{item.con3}</li>
                    <li>{item.con4}</li>
                  </ul>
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

export default Chandigarh
