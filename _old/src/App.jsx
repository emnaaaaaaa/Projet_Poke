import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import TopBar from "./components/TopBar.js";
import SolarSystem from "./components/SolarSystem.js";
import PlanetLevel from "./components/PlanetLevel.js";
import Pokedex from "./components/Pokedex.js";
import AvatarSelect from "./components/AvatarSelect.js";
import { getState } from "./lib/storage.js";

export default function App() {
  const state = getState();
  const hasProfile = Boolean(state.profile?.avatar);

  return (
    <BrowserRouter>
      <TopBar />
      <Routes>
        <Route path="/" element={hasProfile ? <SolarSystem /> : <Navigate to="/profile" />} />
        <Route path="/profile" element={<AvatarSelect />} />
        <Route path="/planet/:planetId" element={hasProfile ? <PlanetLevel /> : <Navigate to="/profile" />} />
        <Route path="/pokedex" element={hasProfile ? <Pokedex /> : <Navigate to="/profile" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}