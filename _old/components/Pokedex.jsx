import React, { useMemo, useState } from "react";
import { getState } from "../lib/storage.js";
import { PLANETS } from "../data/planets.js";
import PokemonCard from "./PokemonCard.jsx";

export default function Pokedex() {
  const state = getState();
  const [planetFilter, setPlanetFilter] = useState("all");

  const captured = useMemo(() => {
    const list = state.captured || [];
    if (planetFilter === "all") return list;
    return list.filter(c => c.planetId === planetFilter);
  }, [state.captured, planetFilter]);

  return (
    <main className="page">
      <h1>Pokédex</h1>
      <p className="muted">Tes Pokémon capturés (stockés en local).</p>

      <div className="row">
        <select className="select" value={planetFilter} onChange={(e) => setPlanetFilter(e.target.value)}>
          <option value="all">Toutes les planètes</option>
          {PLANETS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>

        <div className="chip">
          Total: <b>{state.captured.length}</b>
        </div>
      </div>

      {captured.length === 0 ? (
        <div className="empty">
          Aucun Pokémon ici… Va explorer une planète et capture-en un !
        </div>
      ) : (
        <div className="list">
          {captured.map((c, idx) => (
            <PokemonCard
              key={`${c.id}-${c.date}-${idx}`}
              pokemon={c}
              subtitle={`Capturé sur ${PLANETS.find(p => p.id === c.planetId)?.name ?? c.planetId}`}
            />
          ))}
        </div>
      )}
    </main>
  );
}