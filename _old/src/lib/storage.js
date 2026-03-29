const KEY = "spaceDexState_v1";

const DEFAULT_STATE = {
  profile: { avatar: null, name: "Explorer" }, // avatar: "girl" | "boy"
  progress: {
    unlockedPlanetIndex: 0, // 0 = Mercure
    completedPlanets: {},   // { mercury: true, ... }
  },
  captured: [], // [{ id, name, sprite, planetId, date, types, statsSum }]
};

export function getState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_STATE), ...parsed };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function setAvatar(avatar) {
  const state = getState();
  state.profile.avatar = avatar;
  saveState(state);
  return state;
}

export function resetAll() {
  saveState(structuredClone(DEFAULT_STATE));
}

export function unlockNextPlanet(currentPlanetIndex) {
  const state = getState();
  state.progress.unlockedPlanetIndex = Math.max(state.progress.unlockedPlanetIndex, currentPlanetIndex + 1);
  saveState(state);
  return state;
}

export function markPlanetCompleted(planetId) {
  const state = getState();
  state.progress.completedPlanets[planetId] = true;
  saveState(state);
  return state;
}

export function addCapture(capture) {
  const state = getState();
  // éviter doublon exact sur la même planète (optionnel)
  state.captured.unshift(capture);
  saveState(state);
  return state;
}