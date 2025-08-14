import React from 'react'
import { useNavigate } from 'react-router-dom';
import RedFort from '../images/RedFort.png'
import Nav from '../Components/Nav.jsx'
import Footer from '../Components/Footer.jsx'
import Agra from '../images/Agra.png'
import RockGarden from '../images/RockGarden.png'
import GoldenTemple from '../images/GoldenTemple.png'
import YamunaRiver from '../images/YamunaRiver.png'
import '../Styles/Home.css'


function Home() {
    const navigate = useNavigate();
    const data = [
        {
            image: RedFort,
            head: "Delhi",
            para: "A vibrant blend of history and modernity where ancient monuments stand alongside bustling",
            button: "Explore Delhi"
        },
        {
            image: RockGarden,
            head: "Chandigarh",
            para: "Chandigarh, known as the 'City Beautiful,' is a well-planned city and a union territory serving as the capital of both Punjab and Haryana.",
            button: "Explore Chandigarh"
        },
        {
            image: GoldenTemple,
            head: "Amritsar",
            para: "Amritsar, also known as the 'Golden City,' is a major cultural and historical hub in Punjab, India, renowned for the Golden Temple",
            button: "Explore Amritsar"
        },
        {
            image: YamunaRiver,
            head: "Varanasi",
            para: "Varanasi, also known as Kashi or Benares, is a city steeped in history and spirituality on the banks of the Ganges River in Uttar Pradesh.",
            button: "Explore Varanasi"
        }
    ]
    const data2 = [
        {
            head: "Qutub Minar",
            para: "The tallest brick minaret in the world, built in 1193, surrounded by ancient ruins.",
            span1: "UNESCO Site",
            span2: "Historical"
        },
        {
            head: "Chandni Chowk",
            para: "One of Delhi's oldest and busiest markets offering everything from spices to jewellery.",
            span1: "Shopping",
            span2: "Food"
        },
        {
            head: "Lotus Temple",
            para: "A breathtaking architectural marvel shaped like a lotus flower with serene meditation rooms.",
            span1: "Architecture",
            span2: "Peaceful"
        }
    ]
    return (
        <>
            <Nav />
            <div className="home-dv1">
                <img src={Agra} alt="Agra" />
                <h1>Discover India's Iconic Cities</h1>
                <p>Explore the rich heritage, vibrant culture,<br /> and modern marvels of India's Most famous destinations</p>
                <button className="home-btn1"><a href="#F-cities">Start Exploring</a> </button>
            </div>
            <div className="home-dv2" id="F-cities">
                <h1 className="home-h2">Featured Indian Cities</h1>
                <div className="home-featured-cities">
                    {
                        data && data.map((item, index) => {
                            const cityRoutes = ["/delhi", "/chandigarh", "/amritsar", "/varanasi"];
                            return (
                                <div
                                    className="home-subdv"
                                    key={item.head + index}
                                >
                                    <div>
                                        <img src={item.image} />
                                    </div>
                                    <div className="home-content">
                                        <h2>{item.head}</h2>
                                        <p>{item.para}</p>
                                        <button onClick={() => {navigate(cityRoutes[index]);
                                            window.scrollTo(0,0);
                                        }}>{item.button}</button>
                                    </div>
                                </div>
                            )
                        })}
                </div>
            </div>
            <div className="home-dv3">
                <h2 className="home-h3">Must-Visit Highlights </h2>
                <nav className="home-nav2">
                    <ul>
                        <li><a onClick={() => {navigate('/delhi'); window.scrollTo(0,0);}}>Delhi</a></li>
                        <li><a onClick={() => {navigate('/chandigarh'); window.scrollTo(0,0);}}>Chandigarh</a></li>
                        <li><a onClick={() => {navigate('/amritsar'); window.scrollTo(0,0);}}>Amritsar</a></li>
                        <li><a onClick={() => {navigate('/varanasi'); window.scrollTo(0,0);}}>Varanasi</a></li>
                    </ul>
                </nav><br />
                <hr />
                <div className="home-must-visit">
                    {
                        data2 && data2.map((item, index) => {
                            return (
                                <div key={item.head}>
                                    <h2>{item.head}</h2>
                                    <p>{item.para}</p>
                                    <span id="quality">{item.span1}</span>
                                    <span>{item.span2}</span>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
            <div className="home-dv4">
                <h2>Best Time to Visit These Cities</h2>
                <div className="home-table">
                    <table>
                        <thead>
                            <tr>
                                <th>City</th>
                                <th>Best Months</th>
                                <th>Average Temperature</th>
                                <th>Major Festivals</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Delhi</td>
                                <td>October-March</td>
                                <td>14°C - 25°C</td>
                                <td>Diwali (Nov)</td>
                            </tr>
                            <tr>
                                <td>Chandigarh</td>
                                <td>October-November</td>
                                <td>19°C - 32°C</td>
                                <td>Chandigarh Carnival</td>
                            </tr>
                            <tr>
                                <td>Amritsar</td>
                                <td>October-March</td>
                                <td>16°C - 32°C</td>
                                <td>Baisakhi, Lohri</td>
                            </tr>
                            <tr>
                                <td>Varanasi</td>
                                <td>October-March</td>
                                <td>18°C - 30°C</td>
                                <td>Dev Deepawali (Nov)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="home-dv5">
                <h2>Ready to Explore India's Diverse Cities ?</h2>
                <p> Plan your perfect itinerary with our customized travel guides for each city</p>
                <div className="home-book-tour">
                    <a id="btn5"
                        href="/CityGuides.pdf"
                        download
                        onClick={() => setTimeout(() => alert("City Guides Downloaded Successfully"), 500)}
                    >Download City Guides
                    </a>
                    <button onClick={() => navigate('/tours')}>Book a tour</button>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Home
