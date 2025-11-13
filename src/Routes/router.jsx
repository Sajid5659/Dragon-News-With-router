import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";

const router = createBrowserRouter([
  {
    path: "/",
    element:<HomeLayout></HomeLayout>,
    children : [
      {
        path: '/',
        element: <Home></Home>
      },
      {
        path: '/category/:id',
        element:<CategoryNews></CategoryNews>,
        loader: ()=>fetch("/news.json")
      }
    ]
  },
  {
    path: "/news",
    element: <div>Hello news</div>,
  },
  {
    path: "/auth",
    element: <div>Hello auth</div>,
  },
  {
    path: "/*",
    element: <div> error404</div>,
  },
]);

export default router;