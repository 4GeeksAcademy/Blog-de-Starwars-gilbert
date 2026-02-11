import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MainProvider } from "./hooks/useGlobalReducer.jsx";
import { Layout } from "./pages/Layout.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MainProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </MainProvider>
  </React.StrictMode>
);