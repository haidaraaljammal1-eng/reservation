import { createBrowserRouter, RouterProvider } from "react-router-dom";
import DashboardLayout from "./layout/dashboard";
import WebsiteLayout from "./layout/website";
import AboutDashboardPage from "./pages/dashboard/about/page";
import ContactUsDashboardPage from "./pages/dashboard/contact-us/page";
import HomeDashboardPage from "./pages/dashboard/home/page";
import HomePage from "./pages/website/home/page";
import HotelPage from "./pages/website/hotel/page";


const router = createBrowserRouter([
  {
    path: '/',
    element: <WebsiteLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/hotel",
        element: <HotelPage />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      {
        path: "/dashboard",
        element: <HomeDashboardPage />,
      },
      {
        path: "/dashboard/about",
        element: <AboutDashboardPage />,
      },
      {
        path: "/dashboard/contact-us",
        element: <ContactUsDashboardPage />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
