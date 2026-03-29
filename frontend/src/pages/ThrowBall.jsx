import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { pokemons } from "../data/pokemons";
import { capturePokemon } from "../lib/gameApi";
import {
  consumeAttempt,
  getRemainingAttempts,
  resetAttemptsForPlanet,
} from "../lib/attemptsStorage";

export default function ThrowBall() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hasTried, setHasTried] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [remainingAttempts, setRemainingAttempts] = useState(
    getRemainingAttempts(id)
  );

  useEffect(() => {
    setRemainingAttempts(getRemainingAttempts(id));
    setHasTried(false);
    setIsSuccess(false);
  }, [id]);

  const planets = {
    mercure: {
      name: "Mercure",
      color: "from-slate-300 to-slate-500",
      badge: "border-slate-300/30 bg-slate-400/15 text-slate-200",
      pokemonName: "Piafabec",
      pokemonId: 21,
      successRate: 0.8,
      planetId: 1,
    },
    venus: {
      name: "Vénus",
      color: "from-yellow-300 to-amber-500",
      badge: "border-amber-300/30 bg-amber-400/15 text-amber-200",
      pokemonName: "Togepi",
      pokemonId: 175,
      successRate: 0.7,
      planetId: 2,
    },
    terre: {
      name: "Terre",
      color: "from-cyan-400 to-blue-500",
      badge: "border-cyan-300/30 bg-cyan-400/15 text-cyan-200",
      pokemonName: "Carapuce",
      pokemonId: 7,
      successRate: 0.6,
      planetId: 3,
    },
    mars: {
      name: "Mars",
      color: "from-orange-400 to-red-500",
      badge: "border-orange-300/30 bg-orange-400/15 text-orange-200",
      pokemonName: "Salamèche",
      pokemonId: 4,
      successRate: 0.35,
      planetId: 4,
    },
  };

  const planet = useMemo(() => {
    return (
      planets[id] || {
        name: "Planète inconnue",
        color: "from-violet-400 to-fuchsia-500",
        badge: "border-violet-300/30 bg-violet-400/15 text-violet-200",
        pokemonName: "Inconnu",
        pokemonId: null,
        successRate: 0,
        planetId: 1,
      }
    );
  }, [id]);

  const handleThrow = async () => {
    if (remainingAttempts <= 0 || isSuccess) return;

    const nextAttempts = consumeAttempt(id);
    setRemainingAttempts(nextAttempts);

    const success = Math.random() < planet.successRate;
    setIsSuccess(success);
    setHasTried(true);

    if (success && planet.pokemonId) {
      await capturePokemon({
        pokemonId: planet.pokemonId,
        planetId: planet.planetId,
      });
    }
  };

  const capturedPokemon = planet.pokemonId
    ? pokemons.find((pokemon) => pokemon.id === planet.pokemonId)
    : null;

  const gameState = useMemo(() => {
    if (isSuccess) return "victory";
    if (hasTried && remainingAttempts === 0) return "defeat";
    if (hasTried && !isSuccess) return "retry";
    return "idle";
  }, [hasTried, isSuccess, remainingAttempts]);

  const resultConfig = {
    idle: {
      title: "Prête pour la tentative",
      text: "Lance ta Pokéball pour essayer de capturer ce Pokémon.",
      box: "border-white/10 bg-white/5",
      titleColor: "text-white",
    },
    victory: {
      title: "Victoire",
      text: `${planet.pokemonName} a été capturé avec succès.`,
      box: "border-emerald-400/20 bg-emerald-500/10",
      titleColor: "text-emerald-300",
    },
    retry: {
      title: "Tentative ratée",
      text: `${planet.pokemonName} s’est échappé, mais tu peux encore réessayer.`,
      box: "border-amber-400/20 bg-amber-500/10",
      titleColor: "text-amber-300",
    },
    defeat: {
      title: "Défaite",
      text: `Tu n’as plus d’essais sur ${planet.name}.`,
      box: "border-red-400/20 bg-red-500/10",
      titleColor: "text-red-300",
    },
  };

  const currentResult = resultConfig[gameState];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-8 py-12 text-white lg:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <button
          type="button"
          onClick={() => navigate(`/capture/${id}`)}
          className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
        >
          ← Retour à la capture
        </button>

        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
          <span
            className={`inline-flex rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em] ${planet.badge}`}
          >
            Tentative de capture
          </span>

          <h1 className="mt-6 text-5xl font-semibold leading-tight lg:text-6xl">
            Pokéball sur {planet.name}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 lg:text-lg">
            Chaque tentative consomme un essai réel. La réussite dépend de la difficulté de la planète.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                Pokémon visé
              </p>
              <p className="mt-3 text-lg font-medium text-white/90">
                {planet.pokemonName}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                Chance de réussite
              </p>
              <p className="mt-3 text-lg font-medium text-white/90">
                {Math.round(planet.successRate * 100)}%
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                Essais restants
              </p>
              <p className="mt-3 text-lg font-medium text-white/90">
                {remainingAttempts}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              disabled={remainingAttempts === 0 || isSuccess}
              onClick={handleThrow}
              className={`rounded-2xl px-6 py-3 text-sm font-semibold text-white transition ${
                remainingAttempts === 0 || isSuccess
                  ? "cursor-not-allowed bg-white/10 text-white/40"
                  : `bg-gradient-to-r ${planet.color} hover:scale-[1.02]`
              }`}
            >
              {isSuccess
                ? "Pokémon capturé"
                : remainingAttempts === 0
                ? "Plus d’essais"
                : "Tenter la capture"}
            </button>

            <button
              type="button"
              onClick={() => {
                resetAttemptsForPlanet(id);
                setRemainingAttempts(getRemainingAttempts(id));
                setHasTried(false);
                setIsSuccess(false);
              }}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 backdrop-blur-xl transition hover:bg-white/10"
            >
              Réinitialiser les essais
            </button>

            <button
              type="button"
              onClick={() => navigate("/pokedex")}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 backdrop-blur-xl transition hover:bg-white/10"
            >
              Voir le Pokédex
            </button>
          </div>

          <div className={`mt-10 rounded-[28px] border p-6 ${currentResult.box}`}>
            <p className="text-sm uppercase tracking-[0.18em] text-white/45">
              État de la partie
            </p>

            <p className={`mt-3 text-3xl font-semibold ${currentResult.titleColor}`}>
              {currentResult.title}
            </p>

            <p className="mt-3 max-w-2xl text-white/75">
              {currentResult.text}
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              {gameState === "victory" && capturedPokemon && (
                <>
                  <button
                    type="button"
                    onClick={() => navigate(`/pokemon/${capturedPokemon.id}`)}
                    className="rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
                  >
                    Voir la fiche capturée
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/pokedex")}
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Ouvrir le Pokédex
                  </button>
                </>
              )}

              {gameState === "retry" && (
                <button
                  type="button"
                  onClick={handleThrow}
                  disabled={remainingAttempts === 0}
                  className={`rounded-2xl px-5 py-3 text-sm font-semibold text-white transition ${
                    remainingAttempts === 0
                      ? "cursor-not-allowed bg-white/10 text-white/40"
                      : `bg-gradient-to-r ${planet.color} hover:scale-[1.02]`
                  }`}
                >
                  Retenter maintenant
                </button>
              )}

              {gameState === "defeat" && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      resetAttemptsForPlanet(id);
                      setRemainingAttempts(getRemainingAttempts(id));
                      setHasTried(false);
                      setIsSuccess(false);
                    }}
                    className="rounded-2xl bg-gradient-to-r from-red-400 to-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
                  >
                    Recommencer la planète
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Retour à l’accueil
                  </button>
                </>
              )}

              {gameState === "idle" && (
                <button
                  type="button"
                  onClick={() => navigate(`/capture/${id}`)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Revenir à la capture
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
