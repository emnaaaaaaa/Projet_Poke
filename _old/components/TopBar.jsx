import React from "react";
import { Link, useLocation } from "react-router-dom";
import { getState, resetAll } from "../lib/storage.js";

export default function TopBar() {
  const loc = useLocation();
  const state = getState();
  const avatar = state.profile.avatar;

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brandDot" />
        <span>SpaceDex</span>
      </div>

      <nav className="nav">
        <Link className={loc.pathname === "/" ? "active" : ""} to="/">Système</Link>
        <Link className={loc.pathname === "/pokedex" ? "active" : ""} to="/pokedex">Pokédex</Link>
        <Link className={loc.pathname === "/profile" ? "active" : ""} to="/profile">
          Profil {avatar ? `(${avatar})` : ""}
        </Link>
        <button
          className="btn ghost"
          onClick={() => {
            resetAll();
            window.location.href = "/profile";
          }}
          title="Reset (debug)"
        >
          Reset
        </button>
      </nav>
    </header>
  );
}