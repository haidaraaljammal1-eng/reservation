import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layout";
import AboutPage from "./pages/about/page";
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
    ],
  },
  // {
  //   path: "/",
  //   element: <HomePage />,
  // },
  // {
  //   path: "/about",
  //   element: <AboutPage />,
  // },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
