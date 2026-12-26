import { createBrowserRouter, Routes, Route, Link } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Feed from "./features/post/pages/Feed";
import CreatePost from "./features/post/pages/CreatePost";
import Nav from "./features/shared/components/Nav";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Nav />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  { path: "/login", element: <Login /> },
  {
    path: "/create-post",
    element: <CreatePost />,
  },
  {
    path: "/feed",
    element: <Feed />,
  },
]);
