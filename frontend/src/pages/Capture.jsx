import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getRemainingAttempts,
  resetAttemptsForPlanet,
} from "../lib/attemptsStorage";

export default function Capture() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [remainingAttempts, setRemainingAttempts] = useState(
    getRemainingAttempts(id)
  );

  useEffect(() => {
    setRemainingAttempts(getRemainingAttempts(id));
  }, [id]);

  const planets = {
    mercure: {
      name: "Mercure",
      color: "from-slate-300 to-slate-500",
      badge: "border-slate-300/30 bg-slate-400/15 text-slate-200",
      pokemon: "Piafabec",
      difficulty: "Facile",
      description:
        "Zone d’initiation rapide : les captures sont plus simples et idéales pour apprendre.",
    },
    venus: {
      name: "Vénus",
      color: "from-yellow-300 to-amber-500",
      badge: "border-amber-300/30 bg-amber-400/15 text-amber-200",
      pokemon: "Togepi",
      difficulty: "Facile",
      description:
        "Une zone lumineuse où apparaissent des Pokémon rares mais accessibles.",
    },
    terre: {
      name: "Terre",
      color: "from-cyan-400 to-blue-500",
      badge: "border-cyan-300/30 bg-cyan-400/15 text-cyan-200",
      pokemon: "Pikachu",
      difficulty: "Intermédiaire",
      description:
        "Une planète équilibrée avec des captures plus stratégiques et variées.",
    },
    mars: {
      name: "Mars",
      color: "from-orange-400 to-red-500",
      badge: "border-orange-300/30 bg-orange-400/15 text-orange-200",
      pokemon: "Salamèche",
      difficulty: "Difficile",
      description:
        "Une zone plus intense où les Pokémon sont plus puissants et les captures plus tendues.",
    },
  };

  const planet = useMemo(() => {
    return (
      planets[id] || {
        name: "Planète inconnue",
        color: "from-violet-400 to-fuchsia-500",
        badge: "border-violet-300/30 bg-violet-400/15 text-violet-200",
        pokemon: "Inconnu",
        difficulty: "Inconnue",
        description: "Cette zone n’est pas encore disponible.",
      }
    );
  }, [id]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-8 py-12 text-white lg:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <button
          type="button"
          onClick={() => navigate(`/planet/${id}`)}
          className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
        >
          ← Retour à la planète
        </button>

        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
          <span
            className={`inline-flex rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em] ${planet.badge}`}
          >
            Mode capture
          </span>

          <h1 className="mt-6 text-5xl font-semibold leading-tight lg:text-6xl">
            Capture sur {planet.name}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 lg:text-lg">
            {planet.description}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                Pokémon trouvé
              </p>
              <p className="mt-3 text-lg font-medium text-white/90">
                {planet.pokemon}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                Tentatives restantes
              </p>
              <p className="mt-3 text-lg font-medium text-white/90">
                {remainingAttempts}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                Difficulté
              </p>
              <p className="mt-3 text-lg font-medium text-white/90">
                {planet.difficulty}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              disabled={remainingAttempts === 0}
              onClick={() => navigate(`/throw/${id}`)}
              className={`rounded-2xl px-6 py-3 text-sm font-semibold text-white transition ${
                remainingAttempts === 0
                  ? "cursor-not-allowed bg-white/10 text-white/40"
                  : `bg-gradient-to-r ${planet.color} hover:scale-[1.02]`
              }`}
            >
              {remainingAttempts === 0 ? "Plus d’essais" : "Lancer une Pokéball"}
            </button>

            <button
              type="button"
              onClick={() => {
                resetAttemptsForPlanet(id);
                setRemainingAttempts(getRemainingAttempts(id));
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
        </div>
      </div>
    </div>
  );
}