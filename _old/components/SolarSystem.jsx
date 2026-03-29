import React from "react";
import { Link } from "react-router-dom";
import { PLANETS } from "../data/planets.js";
import { getState } from "../lib/storage.js";

export default function SolarSystem() {
  const state = getState();
  const unlockedIdx = state.progress.unlockedPlanetIndex;

  return (
    <main className="page">
      <h1>Système solaire</h1>
      <p className="muted">Chaque planète est un niveau. Plus tu avances, plus c’est difficile.</p>

      <div className="planetGrid">
        {PLANETS.map((p, idx) => {
          const locked = idx > unlockedIdx;
          const done = Boolean(state.progress.completedPlanets[p.id]);

          return (
            <div key={p.id} className={`planetCard ${locked ? "locked" : ""}`}>
              <div className="planetTop">
                <div className="planetName">{p.name}</div>
                <div className="planetMeta">
                  <span>Niv {p.level}</span>
                  {done ? <span className="tag ok">✓ Clear</span> : <span className="tag">D={Math.round(p.difficulty*100)}%</span>}
                </div>
              </div>

              <div className="planetBody">
                <div className="planetCircle" aria-hidden="true" />
                <div className="planetDesc">
                  Pokémons ID: {p.minId}–{p.maxId}
                </div>
              </div>

              {locked ? (
                <div className="planetBtn disabled">🔒 Verrouillé</div>
              ) : (
                <Link className="planetBtn" to={`/planet/${p.id}`}>Explorer</Link>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}