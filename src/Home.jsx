import React from 'react'

function Home() {
  return (
   <>

  
   <section className="relative min-h-screen bg-black overflow-hidden text-white font-serif">
  <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/20 blur-[100px] rounded-full"></div>
  <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>
<div className="p-10 w-full pl-14 pt-8 pb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2 overflow-hidden ">  
     
     <div >
   <img className='hover:scale-110 transition duration-400 size-50 ml-30  w-40 sm:w-52 md:w-64 h-auto mx-auto rounded-full border-4 border-blue-500/20 shadow-[0_0_50px_rgba(59,130,246,0.5)]  ' src="lk1.jpeg" alt="lk" />


    </div>
       <div className='space-y-2 items-center  '>
    <h1 className='text-2xl text-blue-900 ' >Hello,It's Me   </h1>
    <h1 className="text-3xl  ">LOKESH KUMAR <span className="text-blue-900"> SAIN</span></h1>
    <p  > And I'm a Passionate FRONTEND DEVELOPER From Rajasthan, India.</p>
    <button className="border-2 border-blue-900 hover:bg-white bg-blue-900 hover:text-black text-white rounded-2xl  w-40  p-1.5 font-serif" > <a href="/lokeshkumarsain.pdf" download>
      Download CV
    </a></button>

    </div>
   </div>
</section>
   </>
  )
}

export default Home
