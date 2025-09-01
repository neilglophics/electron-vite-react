import React from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { RouteConfig, routes } from "./routes";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {routes.map((route: RouteConfig, index: number) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
      </Routes>
    </HashRouter>
  );
}
