import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../Styles/Login.css'
import axios from 'axios';

function LogIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const checkValidity = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !pass) {
      setError("All fields are required");
      return;
    }

    const existingUser = JSON.parse(localStorage.getItem("user"));
    if (existingUser.email !== email) {
      setError("Email does not exist");
      return;
    }
    if (existingUser.pass != pass) {
      setError("Incorrect Password");
      return;
    }

    // alert("Login succesfully");
    // navigate('/');
    try {

      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        pass
      });
      console.log(response);
      if (response.status === 201) {
        // const newUser =response.data;
        // localStorage.setItem("user", JSON.stringify(newUser));
        alert("Login Successfully");
        navigate('/');
      }
    }
    catch (err) {
      const errorMeassage = err.response?.data?.message || "Login failed";
      setError(errorMeassage);
    }
  }

  return (
    <>
      <div className="login-page">
        <div className="login-container">
          <div className="login-box">
            <h2> Create an Account</h2>

            <form onSubmit={checkValidity}>
              <label htmlFor="email"> Email</label>
              <input type="email" id="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />

              <label htmlFor="password"> Password</label>
              <input type="password" id="password" placeholder="Enter your password" value={pass} onChange={(e) => setPass(e.target.value)} />

              <p id="error">{error}</p>

              <button type="submit">Login</button>

              <div className="extras">
                <p>New here? <a onClick={() => navigate("/signup")}>Sign Up</a></p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default LogIn
