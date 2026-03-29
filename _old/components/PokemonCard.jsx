import React from "react";

export default function PokemonCard({ pokemon, subtitle }) {
  const name = pokemon?.name ? pokemon.name.toUpperCase() : "UNKNOWN";

  return (
    <div className="pokeCard">
      <div className="pokeLeft">
        <div className="pokeTitle">{name}</div>
        <div className="muted">{subtitle}</div>

        <div className="typeRow">
          {(pokemon.types || []).map(t => (
            <span key={t} className="typeTag">{t}</span>
          ))}
        </div>

        {"statsSum" in pokemon && (
          <div className="muted">Stats total: <b>{pokemon.statsSum}</b></div>
        )}

        {"captureRate" in pokemon && (
          <div className="muted">Capture rate (PokéAPI): <b>{pokemon.captureRate}</b></div>
        )}
      </div>

      <div className="pokeRight">
        {pokemon.sprite ? (
          <img className="sprite" src={pokemon.sprite} alt={pokemon.name} />
        ) : (
          <div className="spriteFallback">?</div>
        )}
      </div>
    </div>
  );
}