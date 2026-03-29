import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { pokemons as basePokemons } from "../data/pokemons";
import { mergeCapturedStatusAsync } from "../lib/pokedexStorage";

export default function PokemonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemons, setPokemons] = useState(basePokemons);

  useEffect(() => {
    async function loadPokemons() {
      const merged = await mergeCapturedStatusAsync(basePokemons);
      setPokemons(merged);
    }

    loadPokemons();
  }, []);

  const pokemon = pokemons.find((p) => String(p.id) === id);

  const badgeType = (type) => {
    switch (type) {
      case "Feu":
        return "bg-orange-500/20 text-orange-300 border-orange-400/30";
      case "Eau":
        return "bg-blue-500/20 text-blue-300 border-blue-400/30";
      case "Plante":
        return "bg-green-500/20 text-green-300 border-green-400/30";
      case "Électrik":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-400/30";
      case "Vol":
        return "bg-sky-500/20 text-sky-300 border-sky-400/30";
      case "Fée":
        return "bg-pink-500/20 text-pink-300 border-pink-400/30";
      default:
        return "bg-white/10 text-white border-white/20";
    }
  };

  const badgeRarity = (rarity) => {
    switch (rarity) {
      case "Légendaire":
        return "bg-violet-500/20 text-violet-300 border-violet-400/30";
      case "Rare":
        return "bg-cyan-500/20 text-cyan-300 border-cyan-400/30";
      default:
        return "bg-white/10 text-white/80 border-white/20";
    }
  };

  if (!pokemon) {
    return (
      <div className="min-h-screen bg-[#050816] px-8 py-12 text-white lg:px-16">
        <button
          type="button"
          onClick={() => navigate("/pokedex")}
          className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          ← Retour au Pokédex
        </button>

        <h1 className="text-4xl font-bold">Pokémon introuvable</h1>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-8 py-12 text-white lg:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => navigate("/pokedex")}
          className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
        >
          ← Retour au Pokédex
        </button>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
            <p className="text-sm text-white/40">#{pokemon.id}</p>

            <div className="mt-6 flex h-80 items-center justify-center rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6">
              <img
                src={pokemon.image}
                alt={pokemon.name}
                className="h-full w-full object-contain drop-shadow-[0_14px_34px_rgba(0,0,0,0.5)]"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Planète
                </p>
                <p className="mt-2 text-lg font-semibold">{pokemon.planet}</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Statut
                </p>
                <p className="mt-2 text-lg font-semibold">
                  {pokemon.captured ? "Capturé" : "À capturer"}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-cyan-200">
              Fiche Pokémon
            </span>

            <h1 className="mt-6 text-5xl font-semibold leading-tight lg:text-6xl">
              {pokemon.name}
            </h1>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className={`rounded-full border px-4 py-2 text-sm font-medium ${badgeType(pokemon.type)}`}>
                {pokemon.type}
              </span>

              <span className={`rounded-full border px-4 py-2 text-sm font-medium ${badgeRarity(pokemon.rarity)}`}>
                {pokemon.rarity}
              </span>

              <span
                className={`rounded-full border px-4 py-2 text-sm font-medium ${
                  pokemon.captured
                    ? "border-emerald-400/30 bg-emerald-500/20 text-emerald-300"
                    : "border-white/15 bg-white/10 text-white/60"
                }`}
              >
                {pokemon.captured ? "Capturé" : "Non capturé"}
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 lg:text-lg">
              {pokemon.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Type principal
                </p>
                <p className="mt-3 text-base font-medium text-white/90">
                  {pokemon.type}
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Niveau de rareté
                </p>
                <p className="mt-3 text-base font-medium text-white/90">
                  {pokemon.rarity}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate("/pokedex")}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 backdrop-blur-xl transition hover:bg-white/10"
              >
                Retour au Pokédex
              </button>

              <button
                type="button"
                onClick={() => navigate(`/planet/${pokemon.planet}`)}
                className="rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
              >
                Aller jouer
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
