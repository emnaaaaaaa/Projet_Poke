export const PLANETS = [
  { id: "mercury", name: "Mercure", level: 1, minId: 1,   maxId: 30,  difficulty: 0.10 },
  { id: "venus",   name: "Vénus",   level: 2, minId: 31,  maxId: 80,  difficulty: 0.18 },
  { id: "earth",   name: "Terre",   level: 3, minId: 81,  maxId: 150, difficulty: 0.25 },
  { id: "mars",    name: "Mars",    level: 4, minId: 151, maxId: 251, difficulty: 0.33 },
  { id: "jupiter", name: "Jupiter", level: 5, minId: 252, maxId: 386, difficulty: 0.42 },
  { id: "saturn",  name: "Saturne", level: 6, minId: 387, maxId: 493, difficulty: 0.52 },
  { id: "uranus",  name: "Uranus",  level: 7, minId: 494, maxId: 649, difficulty: 0.62 },
  { id: "neptune", name: "Neptune", level: 8, minId: 650, maxId: 809, difficulty: 0.72 },
];

export function getPlanetById(id) {
  return PLANETS.find(p => p.id === id);
}