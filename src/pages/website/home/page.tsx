import { Icon } from '@iconify/react'
function Homepage() {
  return (
    <div className="w-full h-screen flex justify-center items-center relative ">
      <img
        className=" absolute object-cover z-0 top-0 w-full h-screen mt-17 "
        src="src\assets\images\pexels-yankrukov-8199169.jpg"
        alt=""
      ></img>

      <div className="absolute mt-17 z-10 h-screen  bg-black/75 inset-0"></div>
      <div className="absolute z-50 text-center">
        <p className=" text-3xl  font-extrabold text-white">
          We Ensure better education <br />
          for a better world
        </p>
        <p className="text-white text-[14px] lg:text-[18px] mt-4">
          Our cutting-edge curriculum is designed to empower students with the
          knowledge, skills, and <br></br>
          experiences needed to excel in the dynamic field of education
        </p>
        <button className=" hover:text-[17px] duration-300 rounded-full bg-white w-40 mt-10 h-10 shadow-lg flex justify-center items-center m-auto cursor-pointer">
          Explore more
          <Icon
            icon="guidance:left-arrow"
            width="24"
            height="24"
            className="mt-0.5 ml-0.5"
          />
        </button>
      </div>
    </div>
  )
}

export default Homepage
