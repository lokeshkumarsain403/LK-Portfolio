import React, {useState} from 'react'
import {Link} from 'react-router-dom';
const Navbar=()=> {
    const[open,setOpen]=useState(false);
  return (
<>
     <nav className='  w-full h-20 z-50 px-4 md:px-8 py-4 flex items-center justify-between text-white tracking-[1px] font-serif    bg-black '>
          <img className='h-25 md:h-30 w-auto pt-2 ' src="lk.png" alt="logo" />
          
      <div className='hidden md:flex gap-12 '>
            <Link to="/" className=' hover:text-blue-900 hover:scale-110 transition duration-300'>Home</Link >
            <Link to="/About" className=' hover:text-blue-900 hover:scale-110 transition duration-300'>About</Link >
            <Link to="/Projects" className=' hover:text-blue-900 hover:scale-110 transition duration-300'>Projects</Link >
            <Link to="/Contact" className=' hover:text-blue-900 hover:scale-110 transition duration-300'>Contact</Link >
            </div>
        
            <button className='md:hidden text-3xl' onClick={() => setOpen(!open) }><i className="fa-solid fa-bars"></i></button>
              {open && (
      <div className='fixed top-15 right-0  bg-black flex flex-col items-end p-2 gap-6 py-6 md:hidden z-40 text-white '>
            <Link to="/" className=' hover:text-blue-900 hover:scale-110 transition duration-300'>Home</Link >
            <Link to="/About" className=' hover:text-blue-900 hover:scale-110 transition duration-300'>About</Link >
            <Link to="/Projects" className=' hover:text-blue-900 hover:scale-110 transition duration-300'>Projects</Link >
               <Link to="/Contact" className=' hover:text-blue-900 hover:scale-110 transition duration-300'>Contact</Link >
            </div>
            )}
            </nav>
</>  
)
}

export default Navbar