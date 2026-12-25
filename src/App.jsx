import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Layouts from "./Layouts/Layouts";
import ProjectDetails from "./pages/projects/ProjectDetails";
import Phollo from "./pages/projects/Phollo";
import TrackR from "./pages/projects/TrackR";
import XlarAI from "./pages/projects/XlarAI";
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
        path: "phollo",
        element: <Phollo />,
      },
      {
        path: "trackr",
        element: <TrackR />,
      },
      {
        path: "xlar-ai",
        element: <XlarAI />,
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
