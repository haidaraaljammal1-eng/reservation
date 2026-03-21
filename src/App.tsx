import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layout";
import AboutPage from "./pages/about/page";
import ContactUs from "./pages/contact-us/page";
import HomePage from "./pages/home/page";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/contact-us",
        element: <ContactUs />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
