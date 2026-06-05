import React from 'react'

function AboutUs() {
  return (
    <div className=" lg:p-25 p-10  flex flex-col lg:flex-row lg:justify-center lg:items-center lg:gap-5 ">
        <img src='src\assets\images\three-graduate-friends-graduation-robes-looking-their-diploma-campus.jpg' className='lg:w-[40%] w-[200px] m-auto mt-8 rounded-3xl'></img>
      <div className='lg:w-[60%]'>
        <p className="text-blue-600 lg:text-1xl text-[12px] font-medium flex  mt-10">
          ABOUT UNIVERSITY
        </p>
        <div >
        <p className="lg:text-[40px] text-[13px] text-blue-900 ">
          Nurturing Tomorrow's<br></br> Leaders Today <br></br></p>
          <p className='text-gray-600 lg:text-[20px] text-[10px]  lg:m-auto'>
          Embark on a transformative educational journey with our university's
          comprehensive education programs. Our cutting-edge curriculum is
          designed to empower students with the knowledge, skills,<br></br><br></br>
           and experiences needed to excel in the dynamic field of education.
          With a
          focus on innovation, hands-on learning, and personalized mentorship,
          our programs prepare aspiring educators to make a meaningful impact in
          classrooms, schools, and communities. Whether you aspire to become a
        
        </p>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
