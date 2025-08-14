import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Signup from './Components/Signup.jsx'
import Login from './Components/Login.jsx'
import Nav from './Components/Nav.jsx'
import Footer from './Components/Footer.jsx'
import Delhi from './Components/Delhi.jsx'
import Chandigarh from './Components/Chandigarh.jsx'
import Amritsar from './Components/Amritsar.jsx'
import Varanasi from './Components/Varanasi.jsx'
import Tours from './Components/Tours.jsx'
import Food from './Components/Food.jsx'
import Hotels from './Components/Hotels.jsx'
import Home from './Components/Home.jsx'
import Feedback from './Components/Feedback.jsx'  


function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/> } />
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/delhi' element={<Delhi/> }/>
        <Route path='/chandigarh' element={ <Chandigarh/> }/>
        <Route path='/amritsar' element={<Amritsar/> }/>
        <Route path='/varanasi' element={<Varanasi/> }/> 
        <Route path='/tours' element={<Tours/>}/>
        <Route path='/food' element={<Food/>}/>
        <Route path='/hotels' element={<Hotels/> }/>
        <Route path='/feedback' element={<Feedback/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
