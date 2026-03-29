import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "./db.js";
import { requireAuth } from "./middleware/auth.js";
import { fetchPokemon, fetchSpecies, pickPlanetRange, pickRarityId, getFrenchFlavor } from "./lib/poke.js";

export const router = express.Router();

router.get("/health", (req, res) => {
  res.json({ ok: true });
});

/* AUTH */
router.post("/auth/register", async (req, res) => {
  const { username, password, email = null, avatar = "girl" } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: "username/password required" });

  const hash = await bcrypt.hash(password, 10);

  try {
    const [r] = await pool.query(
      "INSERT INTO user (personnage_choisi, email, username, password) VALUES (?,?,?,?)",
      [avatar, email, username, hash]
    );
    const id = r.insertId;
    const token = jwt.sign({ id, username }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token });
  } catch (e) {
    if (String(e).includes("Duplicate")) return res.status(409).json({ error: "username already used" });
    res.status(500).json({ error: "server error" });
  }
});

router.post("/auth/login", async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: "username/password required" });

  const [rows] = await pool.query("SELECT id, username, password FROM user WHERE username=?", [username]);
  const user = rows[0];
  if (!user) return res.status(401).json({ error: "invalid credentials" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: "invalid credentials" });

  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
});

router.get("/me", requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    "SELECT id, username, email, personnage_choisi, unlocked_planet_id FROM user WHERE id=?",
    [req.user.id]
  );
  res.json(rows[0]);
});

/* PLANETS */
router.get("/planets", requireAuth, async (req, res) => {
  const [[u]] = await pool.query("SELECT unlocked_planet_id FROM user WHERE id=?", [req.user.id]);
  const [planets] = await pool.query("SELECT * FROM planete ORDER BY id ASC");
  const unlocked = u?.unlocked_planet_id ?? 1;

  res.json(planets.map(p => ({ ...p, locked: p.id > unlocked })));
});

/* ENCOUNTER */
router.get("/planets/:planetId/encounter", requireAuth, async (req, res) => {
  const planetId = Number(req.params.planetId);
  if (!planetId) return res.status(400).json({ error: "invalid planet" });

  const [[u]] = await pool.query("SELECT unlocked_planet_id FROM user WHERE id=?", [req.user.id]);
  if (planetId > (u?.unlocked_planet_id ?? 1)) return res.status(403).json({ error: "planet locked" });

  const rarityId = pickRarityId(planetId);
  const [[rarity]] = await pool.query("SELECT * FROM rarete WHERE id=?", [rarityId]);

  const [minId, maxId] = pickPlanetRange(planetId);
  const pokeId = Math.floor(Math.random() * (maxId - minId + 1)) + minId;

  const [pRows] = await pool.query("SELECT * FROM pokemon WHERE id=?", [pokeId]);
  let p = pRows[0];

  if (!p) {
    const data = await fetchPokemon(pokeId);
    const species = await fetchSpecies(pokeId);

    const name = data.name;
    const sprite = data.sprites?.front_default || "";
    const desc = getFrenchFlavor(species);

    await pool.query(
      "INSERT INTO pokemon (id, nom, image, rarete_id, description) VALUES (?,?,?,?,?)",
      [pokeId, name, sprite, rarityId, desc]
    );

    const [again] = await pool.query("SELECT * FROM pokemon WHERE id=?", [pokeId]);
    p = again[0];
  }

  res.json({ planetId, pokemon: p, rarete: rarity });
});

/* CATCH */
router.post("/catch", requireAuth, async (req, res) => {
  const { planetId, pokemonId, clicks } = req.body || {};
  if (!planetId || !pokemonId) return res.status(400).json({ error: "planetId/pokemonId required" });

  const [rows] = await pool.query(
    "SELECT p.id, r.nombre_click FROM pokemon p JOIN rarete r ON r.id=p.rarete_id WHERE p.id=?",
    [pokemonId]
  );
  const row = rows[0];
  if (!row) return res.status(404).json({ error: "pokemon not found" });

  const required = row.nombre_click;
  if (Number(clicks) < required) return res.status(400).json({ error: "not enough clicks", required });

  await pool.query(
    "INSERT INTO pokemon_user (id_p, id_u, planet_id) VALUES (?,?,?)",
    [pokemonId, req.user.id, planetId]
  );

  const next = Math.min(Number(planetId) + 1, 8);
  await pool.query(
    "UPDATE user SET unlocked_planet_id = GREATEST(unlocked_planet_id, ?) WHERE id=?",
    [next, req.user.id]
  );

  res.json({ success: true, unlocked_planet_id: next });
});

/* POKEDEX */
router.get("/pokedex", requireAuth, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT pu.id, pu.captured_at, pu.planet_id,
            p.id AS pokemon_id, p.nom, p.image, p.description,
            r.nom AS rarete
     FROM pokemon_user pu
     JOIN pokemon p ON p.id = pu.id_p
     JOIN rarete r ON r.id = p.rarete_id
     WHERE pu.id_u=?
     ORDER BY pu.captured_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});