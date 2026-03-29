import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../lib/authStorage";

export default function TopBar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const links = [
    { to: "/", label: "Accueil" },
    { to: "/pokedex", label: "Collection" },
    { to: "/planet/terre", label: "Jeu" },
    { to: "/profil", label: "Profil" },
  ];

  const desktopLinkClass = ({ isActive }) =>
    isActive
      ? "text-cyan-300 font-semibold"
      : "text-white/70 hover:text-white transition";

  const mobileLinkClass = ({ isActive }) =>
    isActive
      ? "rounded-2xl border border-cyan-400/30 bg-cyan-500/15 px-4 py-3 text-cyan-300 font-semibold"
      : "rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/80 transition hover:bg-white/10 hover:text-white";

  return (
    <header className="relative z-30 px-6 py-5 lg:px-16">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-[0.25em] uppercase">
            Spacedex
          </h1>
          <p className="text-sm text-white/60">Explore ton univers Pokémon</p>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={desktopLinkClass}>
              {link.label}
            </NavLink>
          ))}

          {currentUser ? (
            <>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white/80">
                {currentUser.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  navigate("/");
                  window.location.reload();
                }}
                className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-2 text-red-300 transition hover:bg-red-500/20"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={desktopLinkClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={desktopLinkClass}>
                Register
              </NavLink>
            </>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/10"
        >
          {isOpen ? "Fermer" : "Menu"}
        </button>
      </div>

      {isOpen && (
        <div className="mt-4 rounded-[28px] border border-white/10 bg-[#0b1226]/95 p-4 backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={mobileLinkClass}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            {currentUser ? (
              <>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/80">
                  Connecté : {currentUser.name}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    logoutUser();
                    setIsOpen(false);
                    navigate("/");
                    window.location.reload();
                  }}
                  className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-left text-red-300 transition hover:bg-red-500/20"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className={mobileLinkClass}
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className={mobileLinkClass}
                  onClick={() => setIsOpen(false)}
                >
                  Register
                </NavLink>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}