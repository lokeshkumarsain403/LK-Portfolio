import React from 'react'
import {FaGithub, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
function Contact() {
  return (
   <>
    <section className="relative min-h-screen bg-black overflow-hidden text-white font-serif">
  <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/20 blur-[100px] rounded-full"></div>
  <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>
<div className="p-10 w-full pl-14 pt-8 pb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2 overflow-hidden "> 
         <div className='space-y-2'>
        <h1 className='text-4xl font-bold mb-4 text-blue-900'>Contact Me !</h1>
        <p className='text-lg'>
          Feel free to reach out to me if you have any questions or just want to say hello!
        </p>
        <h2 className='text-2xl font-semibold text-blue-900'>Email <FaEnvelope/></h2>
        <a href="mailto:lokeshkumarsain403@gmail.com" className='hover:underline'>
          lokeshkumarsain403@gmail.com
        </a>
        <h2 className='text-2xl font-semibold text-blue-900'>Phone <FaPhone/></h2>
        <a href="tel:+919929734231" className=' hover:underline'>
          +91 9929734231
        </a>
        <h2 className='text-2xl font-semibold text-blue-900'>LinkedIn <FaLinkedin/></h2>
       
        <a href="https://www.linkedin.com/in/lokesh-kumar-sain-084354330?utm_source=share_via&utm_content=profile&utm_medium=member_android" className=' hover:underline'>
         LinkedIn Profile
        </a><br></br>
        <h2 className='text-2xl font-semibold text-blue-900'>GitHub <FaGithub/></h2>
        <a href="https://github.com/lokeshkumarsain403" className=' hover:underline'>
          GitHub Profile
        </a>
        <h2 className='text-2xl font-semibold text-blue-900'>Address <FaMapMarkerAlt/></h2>
        <p> Tonk, Rajasthan (304504)</p>

      </div>
     <div className='  space-y-2 grid border-2 border-whtie rounded-3xl p-8' >
   <h1 className='text-2xl text-center font-bold text-blue-900'>For Enquiry</h1>
  <label >Full Name</label>
  <input type="text" placeholder='Enter Your Full Name' className='border-2 border-white rounded-2xl w-full p-3 bg-black text-white '/>
  <label >Mobile No.</label>
  <input type="text" placeholder='Enter Your Mobile No.' className='border-2 border-white rounded-2xl w-full p-3 bg-black text-white '/>
   <label >Email</label>
  <input type="email" placeholder='Enter Your Email id' className='border-2 border-white rounded-2xl w-full p-3 bg-black text-white '/>
   <label >massage</label>
  <textarea type="text" placeholder='please Enter Your massage...' className='border-2 border-white rounded-2xl w-full p-3 bg-black text-white h-32 resize-none'/>
  <button className="border-2 border-blue-900 hover:bg-white bg-blue-900 hover:text-black text-white  h-12 p-3 h- rounded-2xl ">Send Massage...</button>
  

</div>

        
      
    </div>
    </section>
   </>
  )
}

export default Contact