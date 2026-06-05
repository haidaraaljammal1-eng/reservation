
import { Outlet } from "react-router-dom"
import WebsiteHeader from "./header"

function WebsiteLayout() {
  return (
    <div>
      <WebsiteHeader></WebsiteHeader>
      <Outlet></Outlet>
    </div>
  )
}

export default WebsiteLayout
