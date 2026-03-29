import React from "react";

export default function PokemonCard({ pokemon, rarete }) {
  return (
    <div className="pokeCard">
      <div className="pokeLeft">
        <div className="pokeTitle">{pokemon.nom?.toUpperCase()}</div>
        <div className="muted">Rareté: <b>{rarete.nom}</b> — Clics requis: <b>{rarete.nombre_click}</b></div>
        <div className="muted">{pokemon.description || "Pas de description."}</div>
      </div>
      <div className="pokeRight">
        <img className="sprite" src={pokemon.image} alt={pokemon.nom} />
      </div>
    </div>
  );
}