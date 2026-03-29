import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import TopBar from "./components/TopBar.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import SolarSystem from "./pages/SolarSystem.jsx";
import PlanetLevel from "./pages/PlanetLevel.jsx";
import Pokedex from "./pages/Pokedex.jsx";
import { api, getToken } from "./lib/api.js";

function Protected({ children }) {
  const token = getToken();
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  const [me, setMe] = useState(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    api("/me").then(setMe).catch(() => {});
  }, []);

  return (
    <BrowserRouter>
      <TopBar me={me} />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<Protected><SolarSystem /></Protected>} />
        <Route path="/planet/:planetId" element={<Protected><PlanetLevel /></Protected>} />
        <Route path="/pokedex" element={<Protected><Pokedex /></Protected>} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}