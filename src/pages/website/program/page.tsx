import React from 'react'
import GraduationCapIcon from '@iconify-react/fa6-solid/graduation-cap'
import UserGraduateIcon from '@iconify-react/fa-solid/user-graduate';




function Program() {
  return (
    <div className="w-full min-h-screen pt-17">
      <div className="text-blue-900 flex justify-center items-center lg:text-[20px] text-[15px] lg:mt-10 mt-5">
        OUR PROGRAM
      </div>
      <p className="text-blue-950 flex justify-center items-center lg:text-4xl text-[13px] pb-[10px]">
        What We Offer
      </p>
      <div className="flex flex-col mt-9 lg:flex-row m-auto gap-5 w-[200px] lg:w-[600px]">
        
        <div className="mb-5 relative overflow-hidden rounded-3xl">
          <img
            className="rounded-2xl lg:w-[200px]  lg:w-full lg:h-full object-cover "
            src="src/assets/images/beautiful-smiling-female-graduate-graduation-robe-university-campus.jpg"
            alt=""
          />
          <div className=" absolute inset-0 left-0 bg-blue-500/10 hover:bg-blue-500/30 duration-400 cursor-pointer group flex items-center justify-center">
         <UserGraduateIcon className='size-16 text-white opacity-0
          group-hover:opacity-100 translate-y-15 group-hover:translate-0  transition-all duration-800' />
          </div>
        </div>

        <div className="mb-5 relative overflow-hidden rounded-3xl">
          <img
            className="rounded-3xl lg:w-[200px] lg:w-full h-full object-cover"
            src="src/assets/images/three-graduate-friends-graduation-robes-looking-their-diploma-campus.jpg"
            alt=""
          />
          <div className="absolute  inset-0 left-0 bg-blue-500/10 hover:bg-blue-500/30 duration-400 cursor-pointer group flex items-center justify-center">
            
            <GraduationCapIcon className='size-16 text-white opacity-0 group-hover:opacity-100 
             group-hover:translate-y-0 translate-y-15 transition-all  duration-900  ' />
            
            
          </div>
        </div>
        
      </div>
    </div>
  )
}

export default Program