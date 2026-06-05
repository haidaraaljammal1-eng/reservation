import { Icon } from '@iconify/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
function WebsiteHeader() {
  //framer-motion
  const [sticky, setSticky] = useState(true)

  useEffect(() => {
    const handelScrole = () => {
      if (window.scrollY > 50) {
        setSticky(false)
      } else {
        setSticky(true)
      }
    }
    window.addEventListener('scroll', handelScrole)
  }, [])

  return (
    <div
      className={` bg-blue-900 w-full lg:w-full flex justify-around items-center  z-50 fixed h-17 ${sticky == false ? 'bg-blue-900 duration-500 shadow-lg' : ''}`}
    >
      <div className="flex gap-2 ">
        <Icon
          icon="streamline-plump:graduation-cap-solid"
          width="30"
          height="30"
          className="text-white"
        />
        <p className="font-bold text-white text-[16px] lg:text-3xl">Edusity</p>
      </div>
      <div className=" flex gap-2 items-center w-[290px]  text-[11px] text-white lg:text-[17px] lg:w-[500px] md:w-[400px] md:text-[]">
        <Link
          to={'/'}
          className="pointer-coarse: hover:text-[18px] transition-all duration-200 ease-in-out"
        >
          Home
        </Link>
        <Link
          to={'Program'}
          className="pointer-coarse: hover:text-[18px] transition-all duration-200 ease-in-out"
        >
          Program
        </Link>
        <Link
          to={'About us'}
          className="pointer-coarse: hover:text-[18px] transition-all duration-200 ease-in-out"
        >
          About us
        </Link>
        <Link
          to={'Campus'}
          className="pointer-coarse: hover:text-[18px] transition-all duration-200 ease-in-out"
        >
          Campus
        </Link>
        <Link
          to={'Testimonials'}
          className="pointer-coarse: hover:text-[18px] transition-all duration-200 ease-in-out"
        >
          Testimonials
        </Link>
        <Link
          to={'Contact us'}
          className="pointer-coarse: hover:text-[18px] transition-all duration-200 ease-in-out bg-white rounded-full text-blue-900 p-1.5"
        >
          Contact us
        </Link>
      </div>
    </div>
  )
}

export default WebsiteHeader
