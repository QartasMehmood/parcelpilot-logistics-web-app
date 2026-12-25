import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ShipmentProvider } from "./context/ShipmentContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ShipmentProvider>
          <App />
        </ShipmentProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
