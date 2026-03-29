import { fetchCapturedPokemonIds } from "./gameApi";

export async function mergeCapturedStatusAsync(pokemons) {
  const capturedIds = await fetchCapturedPokemonIds();

  return pokemons.map((pokemon) => ({
    ...pokemon,
    captured: capturedIds.includes(pokemon.id) ? true : pokemon.captured,
  }));
}