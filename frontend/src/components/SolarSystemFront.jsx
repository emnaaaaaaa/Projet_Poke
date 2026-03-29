import { useNavigate } from "react-router-dom";

export default function SolarSystemFront() {
  const navigate = useNavigate();

  const planets = [
    {
      id: "mercure",
      name: "Mercure",
      region: "Kanto",
      size: 70,
      orbit: 140,
      duration: "12s",
      color: "from-orange-200 to-orange-500",
    },
    {
      id: "venus",
      name: "Vénus",
      region: "Johto",
      size: 90,
      orbit: 210,
      duration: "16s",
      color: "from-yellow-200 to-amber-500",
    },
    {
      id: "terre",
      name: "Terre",
      region: "Alola",
      size: 95,
      orbit: 290,
      duration: "20s",
      color: "from-cyan-300 to-blue-600",
    },
    {
      id: "mars",
      name: "Mars",
      region: "Hoenn",
      size: 80,
      orbit: 370,
      duration: "24s",
      color: "from-red-300 to-red-600",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

      <div className="absolute inset-0 opacity-40">
        {Array.from({ length: 80 }).map((_, i) => (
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

      <main className="relative z-10 grid min-h-[calc(100vh-88px)] items-center gap-12 px-8 pb-12 pt-4 lg:grid-cols-[1.1fr_1fr] lg:px-16">
        <section className="max-w-xl">
          <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-cyan-200 backdrop-blur-md">
            Système solaire interactif
          </span>

          <h2 className="mt-6 text-5xl font-semibold leading-tight lg:text-7xl">
            Capture des Pokémon <br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              à travers les planètes
            </span>
          </h2>

          <p className="mt-6 text-base leading-7 text-white/70 lg:text-lg">
            Un univers immersif inspiré du système solaire : chaque planète devient
            un niveau, chaque orbite une aventure, chaque capture une mission.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate("/planet/terre")}
              className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-2xl shadow-white/10 transition hover:scale-[1.03]"
            >
              Commencer l’exploration
            </button>

            <button
              type="button"
              onClick={() => navigate("/pokedex")}
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/10"
            >
              Voir le Pokédex
            </button>
          </div>

          <p className="mt-5 text-sm text-cyan-200/80">
            Astuce : clique directement sur une planète pour ouvrir son niveau.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              ["8", "Planètes"],
              ["150+", "Pokémon"],
              ["∞", "Missions"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
              >
                <div className="text-2xl font-semibold">{value}</div>
                <div className="mt-1 text-sm text-white/60">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="relative flex min-h-[640px] items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            {[140, 210, 290, 370].map((size) => (
              <div
                key={size}
                className="absolute rounded-full border border-white/10"
                style={{ width: size * 2, height: size * 2 }}
              />
            ))}
          </div>

          <div className="absolute h-40 w-40 rounded-full bg-[radial-gradient(circle,_#fff3b0_0%,_#ffd166_25%,_#f59e0b_55%,_rgba(245,158,11,0.15)_75%,_transparent_100%)] blur-[1px] shadow-[0_0_120px_rgba(245,158,11,0.7)]" />

          {planets.map((planet, index) => (
            <div
              key={planet.id}
              className="absolute animate-spin pointer-events-none"
              style={{
                width: planet.orbit * 2,
                height: planet.orbit * 2,
                animationDuration: planet.duration,
                animationDirection: index % 2 === 0 ? "normal" : "reverse",
              }}
            >
              <button
                type="button"
                title={`Ouvrir ${planet.name}`}
                onClick={() => navigate(`/planet/${planet.id}`)}
                className="absolute left-1/2 -top-3 -translate-x-1/2 pointer-events-auto transition hover:scale-110"
                style={{ width: planet.size, height: planet.size }}
              >
                <div
                  className={`h-full w-full rounded-full bg-gradient-to-br ${planet.color} shadow-[0_0_50px_rgba(255,255,255,0.15)] ring-1 ring-white/10`}
                />
                <div className="mt-2 text-center text-xs text-white/70">
                  {planet.name}
                  <br />
                  <span className="text-white/50">{planet.region}</span>
                </div>
              </button>
            </div>
          ))}

          <div className="absolute bottom-8 right-0 z-30 w-[260px] rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur-2xl shadow-2xl shadow-cyan-500/10">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">
              Planète sélectionnée
            </p>

            <h3 className="mt-3 text-2xl font-semibold">Terre</h3>

            <p className="mt-2 text-sm leading-6 text-white/65">
              Niveau intermédiaire, zone équilibrée, idéale pour démarrer et
              capturer des Pokémon rares.
            </p>

            <button
              type="button"
              onClick={() => navigate("/planet/terre")}
              className="relative z-30 mt-5 w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
            >
              Entrer sur Terre
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}