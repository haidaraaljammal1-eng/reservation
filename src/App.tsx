import { createBrowserRouter, RouterProvider } from "react-router-dom";
import WebsiteLayout from "./layout/website";
import Homepage from "./pages/website/home/page";
import Program from "./pages/website/program/page";
import AboutUs from "./pages/website/About us/AboutUs";
import Campus from "./pages/website/campus/campus";

const router = createBrowserRouter([
  {
    path: '/',
    element: <WebsiteLayout></WebsiteLayout>,
    children: [{ index: true, element:  <Homepage></Homepage> },
    { path: "program", element: <Program></Program> },
    {path: "about us", element: <AboutUs></AboutUs>},
    {path: "campus", element: <Campus></Campus>},
    {path: "testimonials", element: <div>Testimonials</div>},
    ]
  }
])
export default function App() {
  return <RouterProvider router={router}></RouterProvider>
};