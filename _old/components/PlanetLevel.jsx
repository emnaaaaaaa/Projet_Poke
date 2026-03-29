import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PLANETS, getPlanetById } from "../data/planets.js";
import { randInt, nowISO } from "../lib/utils.js";
import { getPokemonById, getSpeciesById, computeCatchChance } from "../lib/pokeapi.js";
import { addCapture, markPlanetCompleted, unlockNextPlanet } from "../lib/storage.js";
import PokemonCard from "./PokemonCard.jsx";
import TimingCatch from "./TimingCatch.jsx";

export default function PlanetLevel() {
  const { planetId } = useParams();
  const nav = useNavigate();

  const planet = getPlanetById(planetId);
  const planetIndex = useMemo(() => PLANETS.findIndex(p => p.id === planetId), [planetId]);

  const [loading, setLoading] = useState(false);
  const [encounter, setEncounter] = useState(null);
  const [triesLeft, setTriesLeft] = useState(3);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!planet) nav("/");
  }, [planet, nav]);

  async function explore() {
    setLoading(true);
    setMessage("");
    setTriesLeft(3);
    try {
      const pid = randInt(planet.minId, planet.maxId);
      const p = await getPokemonById(pid);
      const species = await getSpeciesById(pid);

      const statsSum = p.stats.reduce((acc, s) => acc + s.base_stat, 0);
      const chance = computeCatchChance({
        planetDifficulty: planet.difficulty,
        captureRate: species.capture_rate,
        statsSum,
      });

      setEncounter({
        id: p.id,
        name: p.name,
        sprite: p.sprites?.front_default,
        types: p.types?.map(t => t.type.name) ?? [],
        statsSum,
        captureRate: species.capture_rate,
        chance,
      });
    } catch (e) {
      setMessage("Erreur API. Réessaye.");
    } finally {
      setLoading(false);
    }
  }

 function onMiniGameResult(success, accuracy) {
  if (!encounter || triesLeft <= 0) return;

  if (success) {
    addCapture({
      id: encounter.id,
      name: encounter.name,
      sprite: encounter.sprite,
      planetId,
      date: nowISO(),
      types: encounter.types,
      statsSum: encounter.statsSum,
    });

    markPlanetCompleted(planetId);
    unlockNextPlanet(planetIndex);

    setMessage(`✅ Capture réussie ! (${Math.round(accuracy * 100)}% précision)`);
    setTriesLeft(0);
    return;
  }

  const nextTries = triesLeft - 1;
  setTriesLeft(nextTries);

  if (nextTries === 0) {
    setMessage("❌ Raté… Plus de tentatives. Clique sur Explorer pour une nouvelle rencontre.");
  } else {
    setMessage(`❌ Raté… (${Math.round(accuracy * 100)}% précision) Il te reste ${nextTries} tentative(s).`);
  }
}

  if (!planet) return null;

  return (
    <main className="page">
      <div className="levelHeader">
        <div>
          <h1>{planet.name} — Niveau {planet.level}</h1>
          <p className="muted">
            Difficulté: {Math.round(planet.difficulty * 100)}% (plus c’est haut, plus c’est dur)
          </p>
        </div>
        <button className="btn ghost" onClick={() => nav("/")}>← Retour</button>
      </div>

      <section className="panel">
        <div className="row">
          <button className="btn" onClick={explore} disabled={loading}>
            {loading ? "Chargement…" : "Explorer"}
          </button>

          {encounter && triesLeft > 0 && (
  <TimingCatch
    planetDifficulty={planet.difficulty}
    baseChance={encounter.chance}
    triesLeft={triesLeft}
    onResult={onMiniGameResult}
  />
)}

          {encounter && (
            <div className="chip">
              Chance: <b>{Math.round(encounter.chance * 100)}%</b>
            </div>
          )}
        </div>

        {message && <div className="message">{message}</div>}

        {!encounter ? (
          <div className="empty">
            Clique sur <b>Explorer</b> pour trouver un Pokémon sur {planet.name}.
          </div>
        ) : (
          <PokemonCard pokemon={encounter} subtitle={`Rencontre sur ${planet.name}`} />
        )}
      </section>
    </main>
  );
}