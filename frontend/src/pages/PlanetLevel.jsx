import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function PlanetLevel() {
  const { id } = useParams();
  const navigate = useNavigate();

  const planets = {
    mercure: {
      id: "mercure",
      name: "Mercure",
      region: "Kanto",
      difficulty: "Facile",
      color: "from-slate-300 to-slate-500",
      accent: "text-slate-200",
      badge: "border-slate-300/30 bg-slate-400/15 text-slate-200",
      glow: "shadow-[0_0_120px_rgba(180,180,200,0.35)]",
      planetBg:
        "bg-[radial-gradient(circle,_rgba(226,232,240,1)_0%,_rgba(148,163,184,1)_38%,_rgba(71,85,105,1)_75%,_rgba(30,41,59,0.35)_100%)]",
      description:
        "Une petite planète rapide, idéale pour apprendre les bases de l’exploration et démarrer les premières captures.",
      objective: "Terminer le tutoriel de capture et réussir 2 rencontres.",
      recommendedLevel: "Débutant",
      pokemons: ["Chenipan", "Rattata", "Aspicot", "Piafabec"],
    },
    venus: {
      id: "venus",
      name: "Vénus",
      region: "Johto",
      difficulty: "Facile",
      color: "from-yellow-300 to-amber-500",
      accent: "text-amber-200",
      badge: "border-amber-300/30 bg-amber-400/15 text-amber-200",
      glow: "shadow-[0_0_120px_rgba(245,158,11,0.35)]",
      planetBg:
        "bg-[radial-gradient(circle,_rgba(254,240,138,1)_0%,_rgba(251,191,36,1)_36%,_rgba(217,119,6,1)_76%,_rgba(120,53,15,0.35)_100%)]",
      description:
        "Une planète lumineuse et accessible, parfaite pour découvrir de nouveaux Pokémon dans un environnement rassurant.",
      objective: "Explorer la zone et capturer 2 Pokémon rares.",
      recommendedLevel: "Niveau 1+",
      pokemons: ["Togepi", "Mystherbe", "Coxy", "Pichu"],
    },
    terre: {
      id: "terre",
      name: "Terre",
      region: "Alola",
      difficulty: "Intermédiaire",
      color: "from-cyan-400 to-blue-500",
      accent: "text-cyan-200",
      badge: "border-cyan-300/30 bg-cyan-400/15 text-cyan-200",
      glow: "shadow-[0_0_120px_rgba(34,211,238,0.35)]",
      planetBg:
        "bg-[radial-gradient(circle,_rgba(125,211,252,1)_0%,_rgba(59,130,246,1)_35%,_rgba(6,78,153,1)_72%,_rgba(8,47,73,0.35)_100%)]",
      description:
        "Une planète équilibrée, idéale pour commencer l’exploration sérieuse et capturer des Pokémon rares.",
      objective: "Capturer 3 Pokémon pour débloquer la planète suivante.",
      recommendedLevel: "Niveau 2+",
      pokemons: ["Pikachu", "Bulbizarre", "Carapuce", "Roucool"],
    },
    mars: {
      id: "mars",
      name: "Mars",
      region: "Hoenn",
      difficulty: "Difficile",
      color: "from-orange-400 to-red-500",
      accent: "text-orange-200",
      badge: "border-orange-300/30 bg-orange-400/15 text-orange-200",
      glow: "shadow-[0_0_120px_rgba(249,115,22,0.35)]",
      planetBg:
        "bg-[radial-gradient(circle,_rgba(253,186,116,1)_0%,_rgba(249,115,22,1)_34%,_rgba(185,28,28,1)_73%,_rgba(69,10,10,0.35)_100%)]",
      description:
        "Une zone plus agressive, peuplée de Pokémon puissants et de défis plus intenses.",
      objective: "Réussir 5 captures sans échec.",
      recommendedLevel: "Niveau 4+",
      pokemons: ["Salamèche", "Feunard", "Dracaufeu", "Galopa"],
    },
  };

  const planet = useMemo(() => {
    return (
      planets[id] || {
        id: "unknown",
        name: "Planète inconnue",
        region: "Inconnue",
        difficulty: "Inconnue",
        color: "from-violet-400 to-fuchsia-500",
        accent: "text-violet-200",
        badge: "border-violet-300/30 bg-violet-400/15 text-violet-200",
        glow: "shadow-[0_0_120px_rgba(192,132,252,0.35)]",
        planetBg:
          "bg-[radial-gradient(circle,_rgba(216,180,254,1)_0%,_rgba(168,85,247,1)_38%,_rgba(126,34,206,1)_75%,_rgba(59,7,100,0.35)_100%)]",
        description: "Cette planète n’existe pas encore dans le jeu.",
        objective: "Retourner à l’accueil.",
        recommendedLevel: "-",
        pokemons: [],
      }
    );
  }, [id]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-8 py-12 text-white lg:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

      <div className="absolute inset-0 opacity-40">
        {Array.from({ length: 70 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-[2px] w-[2px] rounded-full bg-white animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
        >
          ← Retour à l’accueil
        </button>

        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
            <span
              className={`inline-flex rounded-full border px-4 py-2 text-xs uppercase tracking-[0.22em] ${planet.badge}`}
            >
              Niveau de planète
            </span>

            <h1 className="mt-6 text-5xl font-semibold leading-tight lg:text-6xl">
              {planet.name}
            </h1>

            <p className={`mt-2 text-lg ${planet.accent}`}>{planet.region}</p>

            <div
              className={`mt-6 inline-flex rounded-full bg-gradient-to-r ${planet.color} px-4 py-2 text-sm font-semibold text-white shadow-lg`}
            >
              Difficulté : {planet.difficulty}
            </div>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 lg:text-lg">
              {planet.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Objectif
                </p>
                <p className="mt-3 text-base font-medium text-white/90">
                  {planet.objective}
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Niveau recommandé
                </p>
                <p className="mt-3 text-base font-medium text-white/90">
                  {planet.recommendedLevel}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
  type="button"
  onClick={() => navigate(`/capture/${planet.id}`)}
  className={`rounded-2xl bg-gradient-to-r ${planet.color} px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]`}
>
  Commencer la capture
</button>

              <button
                type="button"
                onClick={() => navigate("/pokedex")}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 backdrop-blur-xl transition hover:bg-white/10"
              >
                Voir le Pokédex
              </button>
            </div>
          </section>

          <aside className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
            <div className="flex items-center justify-center">
              <div
                className={`h-52 w-52 rounded-full ${planet.planetBg} ${planet.glow} ring-1 ring-white/10`}
              />
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-semibold">Pokémon disponibles</h2>
              <p className="mt-2 text-white/60">
                Voici quelques Pokémon que tu peux rencontrer sur cette planète.
              </p>

              <div className="mt-6 grid gap-4">
                {planet.pokemons.length > 0 ? (
                  planet.pokemons.map((pokemon) => (
                    <div
                      key={pokemon}
                      className="rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
                    >
                      <p className="text-lg font-medium">{pokemon}</p>
                    </div>
                  ))
                ) : (
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-white/65">
                    Aucun Pokémon disponible.
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}