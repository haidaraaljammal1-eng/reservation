import { Outlet } from "react-router-dom";
import Header from "./header";
import Sidebar from "./sidebar";

function DashboardLayout() {
  return (
    <div>
      <Header />
      <div className="flex ">
        <Sidebar />
        <div className="bg-gray-200 flex-1 p-2 sm:p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
