import { Link } from "react-router-dom"

function Header() {
  return (
    <div className="flex items-center justify-between p-4 bg-blue-500">
      <Link to={"/"}  >
      <p className="text-white">lamabooking</p></Link>
      <div className=" flex gap-4 items-center">
        <button className="bg-white p-2">login</button>
        <button className="bg-white p-2">regester</button>
      </div>
    </div>
  )
}

export default Header
