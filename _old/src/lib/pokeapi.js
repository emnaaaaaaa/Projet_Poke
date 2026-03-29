import { clamp } from "./utils.js";

const API = "https://pokeapi.co/api/v2";

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// petit cache localStorage (évite de refetch trop)
function cacheKey(k) { return `pokeCache_${k}`; }

function getCache(k) {
  try {
    const raw = localStorage.getItem(cacheKey(k));
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
}
function setCache(k, v) {
  try { localStorage.setItem(cacheKey(k), JSON.stringify(v)); } catch {}
}

export async function getPokemonById(id) {
  const cached = getCache(`pokemon_${id}`);
  if (cached) return cached;

  const data = await fetchJSON(`${API}/pokemon/${id}`);
  setCache(`pokemon_${id}`, data);
  return data;
}

export async function getSpeciesById(id) {
  const cached = getCache(`species_${id}`);
  if (cached) return cached;

  const data = await fetchJSON(`${API}/pokemon-species/${id}`);
  setCache(`species_${id}`, data);
  return data;
}

// Calcule une chance de capture simple mais cohérente
export function computeCatchChance({ planetDifficulty, captureRate, statsSum }) {
  // captureRate: 0..255 (PokéAPI)
  const base = (captureRate / 255);            // 0..1
  const statPenalty = clamp(statsSum / 650, 0, 1) * 0.25; // pénalise les gros stats
  const difficultyPenalty = planetDifficulty;  // 0.10..0.72

  const chance = base - statPenalty - difficultyPenalty;
  return clamp(chance, 0.05, 0.85); // jamais 0, jamais 100%
}