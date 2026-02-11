import React from "react";
import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home.jsx";
import { Single } from "./pages/Single.jsx";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/single/:type/:id" element={<Single />} />
    <Route path="*" element={<h1 className="text-center mt-5">404 Not Found</h1>} />
  </Routes>
);