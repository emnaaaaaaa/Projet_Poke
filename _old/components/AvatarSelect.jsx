import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getState, setAvatar } from "../lib/storage.js";

export default function AvatarSelect() {
  const nav = useNavigate();
  const state = getState();
  const [selected, setSelected] = useState(state.profile.avatar);

  function choose(a) {
    setSelected(a);
    setAvatar(a);
    nav("/");
  }

  return (
    <main className="page">
      <h1>Choisis ton personnage</h1>
      <p className="muted">Tu pourras changer plus tard.</p>

      <div className="avatarGrid">
        <button className={`avatarCard ${selected==="girl" ? "sel":""}`} onClick={() => choose("girl")}>
          <div className="avatarIcon">👩‍🚀</div>
          <div className="avatarLabel">Exploratrice</div>
        </button>
        <button className={`avatarCard ${selected==="boy" ? "sel":""}`} onClick={() => choose("boy")}>
          <div className="avatarIcon">👨‍🚀</div>
          <div className="avatarLabel">Explorateur</div>
        </button>
      </div>
    </main>
  );
}