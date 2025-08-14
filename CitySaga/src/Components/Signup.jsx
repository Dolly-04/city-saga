import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../Styles/Signup.css'
import axios from 'axios';


function SignUp() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [cPass, setCPass] = useState("");
    const [error, setError] = useState("");

    const checkValidity = async(e) => {
        e.preventDefault();
        setError("");

        if (!name || !email || !pass || !cPass) {
            setError("All fields are necessary");
            return;
        }

        if (pass !== cPass) {
            setError("Password does not match");
            return;
        }

        try {
            const response = await axios.post("http://localhost:5000/api/auth/register", {
                name,
                email,
                pass
            });
            console.log(response);
            if (response.status === 201) {
                const newUser = { name, email, pass };
                localStorage.setItem("user", JSON.stringify(newUser));
                alert("User registered succesfully");
                navigate('/login');
            }
        }
        catch (err) {
            const errorMessage = err.response?.data?.message || "Registration failed";
            setError(errorMessage);
        }
    }

    return (
        <>
            <div className="signup-page">
                <div className="signup-container">
                    <div className="signup-box">
                        <h2> Sign Up</h2>
                        <p className="tagline">Create your account to start exploring</p>
                        <form onSubmit={checkValidity}>
                            <label htmlFor="name"> Full Name</label>
                            <input type="text" id="name" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />

                            <label htmlFor="email"> Email</label>
                            <input type="email" id="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />

                            <label htmlFor="password"> Password</label>
                            <input type="password" id="password" placeholder="Create a password" value={pass} onChange={(e) => setPass(e.target.value)} />

                            <label htmlFor="confirm"> Confirm Password</label>
                            <input type="password" id="confirm" placeholder="Re-enter your password" value={cPass} onChange={(e) => setCPass(e.target.value)} />
                            <p id="error">{error}</p>
                            <button type="submit">Create Account</button>

                            <div className="extras">
                                <p>Already have an account? <a onClick={() => navigate("/login")}>Login here</a></p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SignUp
