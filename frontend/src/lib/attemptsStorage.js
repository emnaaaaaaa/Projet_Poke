const STORAGE_KEY = "spacedex_attempts_map";

const DEFAULT_ATTEMPTS = {
  mercure: 3,
  venus: 3,
  terre: 3,
  mars: 2,
};

export function getAttemptsMap() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return {};

  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveAttemptsMap(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

export function getDefaultAttempts(planetId) {
  return DEFAULT_ATTEMPTS[planetId] ?? 0;
}

export function getRemainingAttempts(planetId) {
  const map = getAttemptsMap();
  return map[planetId] ?? getDefaultAttempts(planetId);
}

export function consumeAttempt(planetId) {
  const current = getRemainingAttempts(planetId);
  const next = Math.max(current - 1, 0);

  const map = getAttemptsMap();
  const updatedMap = {
    ...map,
    [planetId]: next,
  };

  saveAttemptsMap(updatedMap);
  return next;
}

export function resetAttemptsForPlanet(planetId) {
  const map = getAttemptsMap();
  const updatedMap = {
    ...map,
    [planetId]: getDefaultAttempts(planetId),
  };

  saveAttemptsMap(updatedMap);
}

export function resetAllAttempts() {
  localStorage.removeItem(STORAGE_KEY);
}