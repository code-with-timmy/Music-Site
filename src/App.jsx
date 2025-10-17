import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import AppLayout from "./ui/AppLayout";
import Home from "./features/home/Home";
import Collection from "./features/Collection/Collection";
import UserCollection from "./features/Collection/UserCollection";
import UserLikes from "./features/Collection/UserLikes";
import { loader as playListLoader } from "./features/home/Home";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: playListLoader,
      },
      {
        path: "/collection",
        element: <Collection />,
        children: [
          {
            index: true, // this makes it the default sub-route
            element: <Navigate to="/collection/my-collection" replace />,
          },
          {
            path: "my-collection", // note: no leading slash needed for nested routes
            element: <UserCollection />,
          },
          {
            path: "likes",
            element: <UserLikes />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
