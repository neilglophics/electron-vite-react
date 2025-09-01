import React, { JSX } from "react";
import Home from "./pages/Home";
import User from "./pages/User";

export interface RouteConfig {
  path: string;
  element: JSX.Element;
  label?: string;
}

export const routes: RouteConfig[] = [
  { path: "/", element: <Home />, label: "Home" },
  { path: "/user", element: <User />, label: "User" },
];
