import dotenv from "dotenv";
dotenv.config();

const BASE = process.env.POKEAPI_BASE;

async function fetchJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export async function fetchPokemon(pokeId) {
  return fetchJSON(`${BASE}/pokemon/${pokeId}`);
}

export async function fetchSpecies(pokeId) {
  return fetchJSON(`${BASE}/pokemon-species/${pokeId}`);
}

export function pickPlanetRange(planetId) {
  const ranges = {
    1: [1, 30],
    2: [31, 80],
    3: [81, 150],
    4: [151, 251],
    5: [252, 386],
    6: [387, 493],
    7: [494, 649],
    8: [650, 809],
  };
  return ranges[planetId] || [1, 150];
}

export function pickRarityId(planetId) {
  const roll = Math.random();
  if (planetId <= 2) {
    if (roll < 0.75) return 1;
    if (roll < 0.95) return 2;
    return 3;
  }
  if (planetId <= 5) {
    if (roll < 0.55) return 1;
    if (roll < 0.85) return 2;
    if (roll < 0.97) return 3;
    return 4;
  }
  if (roll < 0.35) return 1;
  if (roll < 0.70) return 2;
  if (roll < 0.92) return 3;
  return 4;
}

export function getFrenchFlavor(species) {
  const entry = (species.flavor_text_entries || []).find(e => e.language?.name === "fr");
  return entry ? entry.flavor_text.replace(/\s+/g, " ").trim() : null;
}