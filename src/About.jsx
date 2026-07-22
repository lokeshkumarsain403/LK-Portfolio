import React from 'react'

function About() {
  return (
    <>
       <section className="relative min-h-screen bg-black overflow-hidden text-white font-serif">
  <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/20 blur-[100px] rounded-full"></div>
  <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>
<div className="p-10 w-full pl-14 pt-8 pb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2 overflow-hidden "> 
  <div>
   <img className='hover:scale-110 transition duration-400 size-50 ml-30  w-40 sm:w-52 md:w-64 h-auto mx-auto rounded-full border-4 border-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.5)]  ' src="lk1.jpeg" alt="lk" />
    </div>
       <div className='space-y-2 '>
    <h1 className='text-4xl text-blue-900' >About Me   </h1>
    <p> I'm a passionate Full Stack Developer from Tonk Rajasthan, India.<br/> I specialize in building responsive, user-friendly, and modern web applications using HTML, CSS, JavaScript, React.js, and Tailwind CSS.<br/> I enjoy creating clean UI designs and continuously improving my skills by working on real-world projects.<br/> My goal is to become a skilled Full Stack Developer and contribute to impactful digital products</p>
    <h3 className='text-2xl font-semibold text-blue-900'>Name:Lokesh Kumar Sain</h3>
    <h3 className='text-2xl font-semibold text-blue-900'><a href="mailto:lokeshkumarsain403@gmail.com" className=' hover:underline'>Email:lokeshkumarsain403@gmail.com</a></h3>
    <h3 className='text-2xl font-semibold text-blue-900'><a href="tel:+919929734231" className=' hover:underline'>Phone: +91 9929734231</a></h3>
    </div>  

   </div>
   
   </section> 
   </>
  )
}

export default About