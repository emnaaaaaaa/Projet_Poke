import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { pool } from "./db.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3001);
const JWT_SECRET = process.env.JWT_SECRET || "spacedex_dev_secret";

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

function createToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      username: user.username,
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token manquant." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Token invalide." });
  }
}

app.get("/", (req, res) => {
  res.send("Backend Spacedex en ligne");
});

app.get("/api/health", async (req, res) => {
  try {
    await pool.execute("SELECT 1");
    res.json({ ok: true, db: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, db: false });
  }
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, email, password, personnageChoisi } = req.body;

    if (!username || !email || !password || !personnageChoisi) {
      return res.status(400).json({ message: "Champs manquants." });
    }

    const [existingUsers] = await pool.execute(
      "SELECT id FROM `user` WHERE email = ? OR username = ? LIMIT 1",
      [email, username]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        message: "Un compte avec cet email ou ce username existe déjà.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.execute(
      "INSERT INTO `user` (personnage_choisi, email, username, password, unlocked_planet_id) VALUES (?, ?, ?, ?, 1)",
      [personnageChoisi, email, username, hashedPassword]
    );

    const user = {
      id: result.insertId,
      username,
      email,
      personnageChoisi,
      unlockedPlanetId: 1,
      createdAt: new Date().toISOString(),
    };

    const token = createToken(user);

    return res.status(201).json({
      token,
      user,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Champs manquants." });
    }

    const [rows] = await pool.execute(
      "SELECT id, personnage_choisi, email, username, password, unlocked_planet_id, created_at FROM `user` WHERE email = ? LIMIT 1",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }

    const user = rows[0];

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }

    const safeUser = {
      id: user.id,
      username: user.username,
      email: user.email,
      personnageChoisi: user.personnage_choisi,
      unlockedPlanetId: user.unlocked_planet_id,
      createdAt: user.created_at,
    };

    const token = createToken(safeUser);

    return res.json({
      token,
      user: safeUser,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
});

app.get("/api/auth/me", authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id, personnage_choisi, email, username, unlocked_planet_id, created_at FROM `user` WHERE id = ? LIMIT 1",
      [req.user.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Utilisateur introuvable." });
    }

    const user = rows[0];

    return res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        personnageChoisi: user.personnage_choisi,
        unlockedPlanetId: user.unlocked_planet_id,
        createdAt: user.created_at,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

app.get("/api/game/captured", authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id_p FROM pokemon_user WHERE id_u = ?",
      [req.user.id]
    );

    const capturedPokemonIds = rows.map((row) => row.id_p);

    return res.json({ capturedPokemonIds });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
});

app.post("/api/game/capture", authMiddleware, async (req, res) => {
  try {
    const { pokemonId, planetId } = req.body;

    if (!pokemonId || !planetId) {
      return res.status(400).json({ message: "Champs manquants." });
    }

    const [pokemonRows] = await pool.execute(
      "SELECT id FROM pokemon WHERE id = ? LIMIT 1",
      [pokemonId]
    );

    if (pokemonRows.length === 0) {
      return res.status(404).json({ message: "Pokémon introuvable." });
    }

    const [existingRows] = await pool.execute(
      "SELECT id FROM pokemon_user WHERE id_u = ? AND id_p = ? LIMIT 1",
      [req.user.id, pokemonId]
    );

    if (existingRows.length > 0) {
      return res.json({ success: true, alreadyCaptured: true });
    }

    await pool.execute(
      "INSERT INTO pokemon_user (id_p, id_u, planet_id) VALUES (?, ?, ?)",
      [pokemonId, req.user.id, planetId]
    );

    return res.status(201).json({
      success: true,
      captured: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur." });
  }
});
