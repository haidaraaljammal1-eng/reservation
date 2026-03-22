import { Outlet } from "react-router-dom"
import Header from "./header"

function WebsiteLayout() {
  return (
    <div className="max-w-7xl mx-auto">
      <Header />
      <Outlet />
    </div>
  )
}

export default WebsiteLayout
