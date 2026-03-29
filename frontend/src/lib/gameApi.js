import { getToken } from "./authStorage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export async function fetchCapturedPokemonIds() {
  const token = getToken();
  if (!token) return [];

  try {
    const response = await fetch(`${API_URL}/game/captured`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) return [];
    return data.capturedPokemonIds || [];
  } catch {
    return [];
  }
}

export async function capturePokemon({ pokemonId, planetId }) {
  const token = getToken();
  if (!token) {
    return { success: false, message: "Utilisateur non connecté." };
  }

  try {
    const response = await fetch(`${API_URL}/game/capture`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ pokemonId, planetId }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || "Erreur lors de la capture.",
      };
    }

    return { success: true, data };
  } catch {
    return { success: false, message: "Impossible de joindre le backend." };
  }
}
