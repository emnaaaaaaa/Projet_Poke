import { Routes, Route } from "react-router-dom";
import TopBar from "./components/TopBar";
import SolarSystem from "./pages/SolarSystem";
import Pokedex from "./pages/Pokedex";
import PlanetLevel from "./pages/PlanetLevel";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Capture from "./pages/Capture";
import ThrowBall from "./pages/ThrowBall";
import PokemonDetail from "./pages/PokemonDetail";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <TopBar />

      <Routes>
        <Route path="/" element={<SolarSystem />} />
        <Route path="/pokedex" element={<Pokedex />} />
        <Route path="/pokemon/:id" element={<PokemonDetail />} />
        <Route path="/planet/:id" element={<PlanetLevel />} />
        <Route path="/capture/:id" element={<Capture />} />
        <Route path="/profil" element={<Profile />} />
        <Route path="/throw/:id" element={<ThrowBall />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}