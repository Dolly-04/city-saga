import React, { useEffect, useState } from 'react';
import logo from '../images/logo.png';
import { useNavigate } from 'react-router-dom';
import '../Styles/Nav.css';

function Nav() {
    const [user, setUser] = useState(null);
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        setShowDropdown(false);
        navigate('/');
    };

    return (
        <nav className="nav1">
            <div className="logo">
                <img src={logo} alt="City Logo" />
                <span>Explore the Cities</span>
            </div>

            <ul className="nav-list">
                <li><a onClick={() => navigate('/')}>🏠 Home</a></li>

                <li className="dropdown">
                    🏙️ Cities
                    <ul className="dropdown-menu">
                        <li><a onClick={() => navigate('/delhi')}>Delhi</a></li>
                        <li><a onClick={() => navigate('/chandigarh')}>Chandigarh</a></li>
                        <li><a onClick={() => navigate('/amritsar')}>Amritsar</a></li>
                        <li><a onClick={() => navigate('/varanasi')}>Varanasi</a></li>
                    </ul>
                </li>

                <li><a onClick={() => navigate('/tours')}>🌍 Tours</a></li>
                <li><a onClick={() => navigate('/feedback')}>💬 Feedback</a></li>
                <li><a onClick={() => navigate('/food')}>🍴 Food</a></li>
                <li><a onClick={() => navigate('/hotels')}>🛏️ Hotels</a></li>
            </ul>

            <div
                className={`user-info ${showDropdown ? 'showDropdown' : ''}`}
                onMouseLeave={() => setShowDropdown(false)}
            >
                {user ? (
                    <>
                        <span
                            className="user-username"
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            👤 Hi, {user.name} 
                        </span>
                        <div className="auth-dropdown">
                            <button onClick={handleLogout}>Logout</button>
                        </div>
                    </>
                ) : (
                    <button className="auth-button" onClick={() => navigate('/signup')}>
                        SignUp
                    </button>
                )}
            </div>
        </nav>
    );
}

export default Nav;
