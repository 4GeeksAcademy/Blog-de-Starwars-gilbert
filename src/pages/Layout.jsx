import React from "react";
import { Navbar } from "../components/Navbar.jsx";
import { Footer } from "../components/Footer.jsx";
import { AppRoutes } from "../routes.jsx";

export const Layout = () => (
  <div>
    <Navbar />
    <div style={{ minHeight: "85vh" }}>
      <AppRoutes />
    </div>
    <Footer />
  </div>
);