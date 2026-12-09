import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Layouts from "./Layouts/Layouts";
import ProjectDetails from "./pages/projects/ProjectDetails";
import Afrophuket from "./pages/projects/Afrophuket";
import LuckyWho from "./pages/projects/LuckyWho";
import Sellza from "./pages/projects/Sellza";
import Veyra from "./pages/projects/Veyra";
import AlphaSync from "./pages/projects/AlphaSync";
import NotFound from "./pages/NotFound";

const route = createBrowserRouter([
  {
    path: "/",
    element: <Layouts />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
  {
    path: "/projects",
    element: <ProjectDetails />,
    children: [
      {
        path: "afrophuket",
        element: <Afrophuket />,
      },
      {
        path: "luckywho",
        element: <LuckyWho />,
      },
      {
        path: "sellza",
        element: <Sellza />,
      },
      {
        path: "veyra",
        element: <Veyra />,
      },
      {
        path: "alphasync",
        element: <AlphaSync />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default function App() {
  return <RouterProvider router={route} />;
}
