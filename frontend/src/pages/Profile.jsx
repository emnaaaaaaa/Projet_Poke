import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { pokemons as basePokemons } from "../data/pokemons";
import { mergeCapturedStatusAsync } from "../lib/pokedexStorage";
import { fetchCurrentUser, getCurrentUser, logoutUser } from "../lib/authStorage";

export default function Profile() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [pokemons, setPokemons] = useState(basePokemons);

  useEffect(() => {
    async function loadData() {
      const user = await fetchCurrentUser();
      if (user) {
        setCurrentUser(user);
      }

      const merged = await mergeCapturedStatusAsync(basePokemons);
      setPokemons(merged);
    }

    loadData();
  }, []);

  const capturedCount = pokemons.filter((pokemon) => pokemon.captured).length;
  const totalCount = pokemons.length;
  const progress = totalCount > 0 ? Math.round((capturedCount / totalCount) * 100) : 0;

  if (!currentUser) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[#050816] px-8 py-12 text-white lg:px-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

        <div className="relative z-10 mx-auto max-w-3xl rounded-[32px] border border-white/10 bg-white/5 p-8 text-center backdrop-blur-2xl">
          <h1 className="text-4xl font-semibold">Aucun profil connecté</h1>
          <p className="mt-4 text-white/70">
            Connecte-toi ou crée un compte pour voir ton profil joueur.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-white"
            >
              Se connecter
            </button>

            <button
              type="button"
              onClick={() => navigate("/register")}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white"
            >
              Créer un compte
            </button>
          </div>
        </div>
      </div>
    );
  }

  const firstLetter = currentUser.username?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-8 py-12 text-white lg:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
        >
          ← Retour à l’accueil
        </button>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-cyan-200">
              Profil joueur
            </span>

            <h1 className="mt-6 text-5xl font-semibold leading-tight lg:text-6xl">
              {currentUser.username}
            </h1>

            <p className="mt-3 text-lg text-white/60">{currentUser.email}</p>

            <div className="mt-8 flex h-56 items-center justify-center rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-violet-500/10">
              <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-white/10 text-4xl font-bold text-cyan-300">
                {firstLetter}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Personnage
                </p>
                <p className="mt-2 text-base font-semibold">
                  {currentUser.personnageChoisi}
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Planète débloquée
                </p>
                <p className="mt-2 text-base font-semibold">
                  {currentUser.unlockedPlanetId}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
            <h2 className="text-3xl font-semibold">Progression</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-white/70">
              Voici un aperçu de ta progression actuelle dans l’univers Spacedex.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Pokémon capturés
                </p>
                <p className="mt-3 text-2xl font-semibold">
                  {capturedCount} / {totalCount}
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                  Progression
                </p>
                <p className="mt-3 text-2xl font-semibold">{progress}%</p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm uppercase tracking-[0.18em] text-white/45">
                Barre de progression
              </p>

              <div className="mt-4 h-4 w-full rounded-full bg-white/10">
                <div
                  className="h-4 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-3 text-lg font-medium text-cyan-300">
                {progress}% complété
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate("/pokedex")}
                className="rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
              >
                Voir le Pokédex
              </button>

              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  navigate("/");
                  window.location.reload();
                }}
                className="rounded-2xl border border-red-400/20 bg-red-500/10 px-6 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
              >
                Déconnexion
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
