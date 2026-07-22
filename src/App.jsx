import { useState } from 'react'
import Home from './Home'
import Navbar from './Navbar'
import About from './About'
import Contact from './Contact'
import Projects from './Projects'

import {Routes,Route} from 'react-router-dom';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
    <Routes>
    <Route  path="/" element={<Home/>}/>
     <Route  path="/About" element={<About/>}/>
     <Route path="/Projects" element={<Projects/>} />
     <Route path="/Contact" element={<Contact/>} />
  </Routes>
    </>
  )
}

export default App
