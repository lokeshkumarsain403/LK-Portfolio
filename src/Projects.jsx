import React from 'react'

function Projects() {
  return (
  <>
  <section className="relative min-h-screen bg-black overflow-hidden text-white font-serif">
    <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/20 blur-[100px] rounded-full"></div>
  <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>
  <div className=' text-white tracking-[0.5px] font-serif p-10 w-full pl-14 pt-8 pb-8  '>
  <div className='space-y-2 pb-4'>
    <h1 className='text-4xl font-bold mb-4 text-white '>My Creative<br></br><span className="text-blue-900"> Projects</span> </h1>
    <p className='text-lg'>
      Here are some of the projects I've worked on. Click on the links to view Project !
    </p>
     </div>
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-hidden">
      <div className="space-y-2">
      <img src="lk.png" alt="Project 1" className="w-full size-60" />
      <h3 className="text-xl font-bold mb-2 text-blue-900">LK PORTFOLIO</h3>
      <p className="">
        A personal portfolio  built with React & Tailwind CSS.
      </p>
      <button className="border-2 border-blue-900 bg-blue-900 text-white hover:text-black hover:bg-white  rounded-2xl  w-40  p-1.5 font-serif"><a href="https://github.com/lokeshkumarsain403" target="_blank" rel="noopener noreferrer">View Project</a></button>
      </div>
      <div className="space-y-2">
      <img src="logo2.png" alt="Project 2" className="w-full size-60" />
      <h3 className="text-xl font-bold mb-2 text-blue-900">AJAY FLIM'S</h3>
      <p className="t">
       It showcases my skills in web development and design.
      </p>
      <button className="border-2 border-blue-900 bg-blue-900 text-white hover:text-black hover:bg-white  rounded-2xl  w-40  p-1.5 font-serif"><a href="https://github.com/lokeshkumarsain403/Ajay-film-s-" target="_blank" rel="noopener noreferrer">View Project</a></button>
      </div>
      <div className="space-y-2">
      <img src="age.png" alt="Project 3" className="w-full size-60" />
      <h3 className="text-xl font-bold mb-2 text-blue-900">AGE CALCULATOR</h3>
      <p className="">
        A age calculator website built with React & Tailwind CSS.
      </p>
      <button className="border-2 border-blue-900 bg-blue-900 text-white hover:text-black hover:bg-white  rounded-2xl  w-40  p-1.5 font-serif"><a href="https://github.com/lokeshkumarsain403/age_calculator" target="_blank" rel="noopener noreferrer">View Project</a></button>
      </div>
      <div className="space-y-2">
      <img src="appleweb.png" alt="Project 4" className="w-full size-60" />
      <h3 className="text-xl font-bold mb-2 text-blue-900">Apple web</h3>
      <p className="">
        A simple apple web site built with React and Tailwind CSS.
      </p>
      <button className="border-2 border-blue-900 bg-blue-900 text-white hover:text-black hover:bg-white  rounded-2xl  w-40  p-1.5 font-serif"><a href="https://github.com/lokeshkumarsain403/appleweb" target="_blank" rel="noopener noreferrer">View Project</a></button>
      </div>
   </div>
  </div>
  </section>
  </>
  )
}

export default Projects
