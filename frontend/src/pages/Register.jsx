import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../lib/authStorage";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    personnageChoisi: "girl",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await registerUser(form);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate("/profil");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816] px-8 py-12 text-white lg:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(71,132,255,0.20),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(179,76,255,0.18),_transparent_20%),linear-gradient(180deg,#040816_0%,#070d1f_45%,#03050f_100%)]" />

      <div className="relative z-10 mx-auto max-w-xl rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
        <h1 className="text-4xl font-semibold">Créer un compte</h1>
        <p className="mt-3 text-white/70">
          Inscris-toi pour créer ton profil joueur Spacedex.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-white/70">Username</label>
            <input
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full rounded-2xl border border-white/10 bg-[#0b1226] px-4 py-3 text-white outline-none placeholder:text-white/30"
              placeholder="Ton pseudo"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-2xl border border-white/10 bg-[#0b1226] px-4 py-3 text-white outline-none placeholder:text-white/30"
              placeholder="tonemail@email.com"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">Mot de passe</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full rounded-2xl border border-white/10 bg-[#0b1226] px-4 py-3 text-white outline-none placeholder:text-white/30"
              placeholder="********"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">
              Personnage choisi
            </label>
            <select
              name="personnageChoisi"
              value={form.personnageChoisi}
              onChange={handleChange}
              className="w-full rounded-2xl border border-white/10 bg-[#0b1226] px-4 py-3 text-white outline-none"
            >
              <option value="girl">Girl</option>
              <option value="boy">Boy</option>
            </select>
          </div>

          {error && (
            <div className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
          >
            Créer mon compte
          </button>
        </form>
      </div>
    </div>
  );
}
