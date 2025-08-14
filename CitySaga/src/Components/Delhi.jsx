import React from 'react'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import '../Styles/Delhi.css'
import { useState, useEffect } from 'react';


function Delhi() {

    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetch('/data/delhi-history.json')
            .then(res => res.json())
            .then(data => setHistory(data))
            .catch(err => console.error('Failed to fetch places:', err));
    }, []);

    const [places, setPlaces] = useState([]);

    useEffect(() => {
        fetch('/data/delhi-places.json')
            .then(res => res.json())
            .then(data => setPlaces(data))
            .catch(err => console.error('Failed to fetch places:', err));
    }, []);



    const [food, setFood] = useState([]);

    useEffect(() => {
        fetch('/data/delhi-food.json')
            .then(res => res.json())
            .then(data => setFood(data))
            .catch(err => console.error('Failed to fetch food:', err));
    }, []);

    const [mustTry, setMustTry] = useState([]);
    useEffect(() => {
        fetch('/data/delhi-musttry.json')
            .then(res => res.json())
            .then(data => setMustTry(data))
            .catch(err => console.error('Failed to fetch must try:', err));
    }, []);

    const [culture, setCulture] = useState([]);
    useEffect(() => {
        fetch('/data/delhi-culture.json')
            .then(res => res.json())
            .then(data => setCulture(data))
            .catch(err => console.error('Failed to fetch culture:', err));
    }, []);

    const [facts, setFacts] = useState([]);
    useEffect(() => {
        fetch('/data/delhi-facts.json')
            .then(res => res.json())
            .then(data => setFacts(data))
            .catch(err => console.error('Failed to fetch facts:', err));
    }, []);

    const [foot, setFoot] = useState([]);
    useEffect(() => {
        fetch('/data/delhi-foot.json')
            .then(res => res.json())
            .then(data => setFoot(data))
            .catch(err => console.error('Failed to fetch foot:', err));
    }, []);

    return (
        <div>
            <>
                <Nav />
                <div className="dv1">
                    <h1>Delhi</h1>
                    <p>The Heart of India- Where History Meets Modernity</p>
                    <div className="subdv1">
                        <a href="#history">Historic Capital</a>
                        <a href="#famous-places">Famous places</a>
                        <a href="#food">Food Heaven</a>
                        <a href="#cultur">Culture</a>
                    </div>
                </div>
                <div className="dv2" id="history">
                    <h1>Rich History</h1>
                    <p>Delhi has been continuously inhabited since ancient times and has served as the <br />capital of various
                        kingdoms and empires for over a millennium.</p>
                    <div className="dv2-subdv1">
                        {
                            (history && history.map((item, index) => {
                                return (
                                    <div className="ancient">
                                        <span>{item.span}</span>
                                        <h1>{item.head}</h1>
                                        <p>{item.para}.</p>
                                    </div>
                                )
                            }))
                        }
                    </div>
                </div>
                <div className="dv3" id="famous-places">
                    <h1>Famous Places</h1>
                    <p id="famous-place">Discover the architectural marvels and iconic landmarks that make Delhi a<br />
                        treasure trove of history and culture.</p>
                    <div className="dv3-subdv1">
                        {
                            (places && places.map((item, index) => {
                                return (
                                    <div className="red-fort" key={index}>
                                        <span>{item.span}</span>
                                        <h2>{item.head}</h2>
                                        <p>{item.para}</p>
                                        <div className="time-span">
                                            <p>{item.p1} </p>
                                            <p>{item.p2}</p>
                                        </div>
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
                    <p className="food">Delhi's food scene is a perfect blend of traditional flavors and modern innovations,<br />
                        offering everything
                        from
                        street food to fine dining.</p>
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
                        <h2>Street Food Paradise</h2>
                        <dl>
                            <dt>🌮Chandni Chowk</dt>
                            <dd>Historic market famous for paranthas, jalebis, and traditional sweets</dd>
                            <dt>🍢Khan Market</dt>
                            <dd>Upscale market with diverse food options and trendy cafes</dd>
                            <dt>🥟Connaught Place</dt>
                            <dd>Central hub with restaurants serving cuisines from around the world</dd>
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
                    <h1>Cultural Heritage</h1>
                    <p id="culture">Delhi's vibrant culture is a beautiful tapestry woven from centuries of diverse<br /> influences,
                        traditions, and
                        modern innovations.</p>
                    <div className="dv6-subdv1">
                        {
                            (culture && culture.map((item, index) => {
                                return (
                                    <div>
                                        <span>{item.span}</span>
                                        <h2>{item.head}</h2>
                                        <p>{item.para}</p>
                                        <div className="time-span">
                                            <p>{item.p1}</p>
                                            <p>{item.p2}</p>
                                        </div>
                                    </div>
                                )
                            }))
                        }
                    </div>
                </div>
                <div className="dv7">
                    <h3>Quick Facts</h3>
                    <p>Essential information about India's capital city</p>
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
                                        <span>{item.span}</span>
                                        <h3>{item.head}</h3>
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
        </div>
    )
}

export default Delhi
