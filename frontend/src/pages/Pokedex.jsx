import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { pokemons as basePokemons } from "../data/pokemons";
import { mergeCapturedStatusAsync } from "../lib/pokedexStorage";

export default function Pokedex() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("Tous");
  const [captureFilter, setCaptureFilter] = useState("Tous");
  const [pokemons, setPokemons] = useState(basePokemons);

  useEffect(() => {
    async function loadPokemons() {
      const merged = await mergeCapturedStatusAsync(basePokemons);
      setPokemons(merged);
    }

    loadPokemons();
  }, []);

  const types = ["Tous", ...new Set(pokemons.map((pokemon) => pokemon.type))];

  const filteredPokemons = useMemo(() => {
    return pokemons.filter((pokemon) => {
      const matchesSearch = pokemon.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        selectedType === "Tous" || pokemon.type === selectedType;

      const matchesCaptured =
        captureFilter === "Tous" ||
        (captureFilter === "Capturés" && pokemon.captured) ||
        (captureFilter === "À capturer" && !pokemon.captured);

      return matchesSearch && matchesType && matchesCaptured;
    });
  }, [pokemons, search, selectedType, captureFilter]);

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

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-8 py-12 text-white lg:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
        >
          ← Retour à l’accueil
        </button>

        <div className="mb-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-cyan-200">
              Collection Pokémon
            </span>

            <h1 className="mt-6 text-5xl font-semibold leading-tight lg:text-6xl">
              Pokédex spatial
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-white/70 lg:text-lg">
              Explore ta collection, filtre les espèces rencontrées et ouvre
              chaque fiche détaillée.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">Total</p>
              <p className="mt-2 text-2xl font-semibold">{pokemons.length}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">Capturés</p>
              <p className="mt-2 text-2xl font-semibold">
                {pokemons.filter((p) => p.captured).length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">Affichés</p>
              <p className="mt-2 text-2xl font-semibold">{filteredPokemons.length}</p>
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <label className="mb-3 block text-sm font-medium text-white/70">
                Rechercher un Pokémon
              </label>
              <input
                type="text"
                placeholder="Ex: Pikachu"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-[#0b1226] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-cyan-400/40"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-white/70">
                Filtrer par type
              </label>
              <div className="flex flex-wrap gap-2">
                {types.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                      selectedType === type
                        ? "border-cyan-400/40 bg-cyan-500/20 text-cyan-300"
                        : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-3 block text-sm font-medium text-white/70">
              Statut de capture
            </label>
            <div className="flex flex-wrap gap-2">
              {["Tous", "Capturés", "À capturer"].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setCaptureFilter(status)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    captureFilter === status
                      ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-300"
                      : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {filteredPokemons.map((pokemon) => (
            <div
              key={pokemon.id}
              className="group rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-2xl transition hover:-translate-y-1 hover:bg-white/10 hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-white/40">#{pokemon.id}</p>
                  <h2 className="mt-2 text-2xl font-semibold">{pokemon.name}</h2>
                </div>

                <div
                  className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                    pokemon.captured
                      ? "border-emerald-400/30 bg-emerald-500/20 text-emerald-300"
                      : "border-white/15 bg-white/10 text-white/60"
                  }`}
                >
                  {pokemon.captured ? "Capturé" : "Non capturé"}
                </div>
              </div>

              <div className="mt-6 flex h-40 items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4 transition group-hover:from-cyan-500/10 group-hover:to-violet-500/10">
                <img
                  src={pokemon.image}
                  alt={pokemon.name}
                  className="h-full w-full object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className={`rounded-full border px-3 py-1 text-xs font-medium ${badgeType(pokemon.type)}`}>
                  {pokemon.type}
                </span>
                <span className={`rounded-full border px-3 py-1 text-xs font-medium ${badgeRarity(pokemon.rarity)}`}>
                  {pokemon.rarity}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate(`/pokemon/${pokemon.id}`)}
                className="mt-6 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Voir la fiche
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

