-- DB: spacedex

DROP TABLE IF EXISTS pokemon_user;
DROP TABLE IF EXISTS pokemon;
DROP TABLE IF EXISTS rarete;
DROP TABLE IF EXISTS `user`;
DROP TABLE IF EXISTS planete;

CREATE TABLE planete (
  id INT PRIMARY KEY,
  nom VARCHAR(50) NOT NULL,
  image VARCHAR(500) NULL,
  propriete JSON NULL,
  forme VARCHAR(30) NOT NULL,
  couleurs VARCHAR(120) NOT NULL,
  texture VARCHAR(120) NULL
);

CREATE TABLE `user` (
  id INT AUTO_INCREMENT PRIMARY KEY,
  personnage_choisi VARCHAR(20) NOT NULL, -- "girl" | "boy"
  email VARCHAR(255) NOT NULL UNIQUE,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,         -- hash bcrypt
  unlocked_planet_id INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_user_planet
    FOREIGN KEY (unlocked_planet_id) REFERENCES planete(id)
);

CREATE TABLE rarete (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(30) NOT NULL,
  nombre_click INT NOT NULL,
  bouge BOOLEAN NOT NULL DEFAULT 0,
  trajectoire VARCHAR(30) NOT NULL DEFAULT 'static',
  vitesse FLOAT NOT NULL DEFAULT 1.0
);

CREATE TABLE pokemon (
  id INT PRIMARY KEY, -- id PokéAPI
  nom VARCHAR(80) NOT NULL,
  image VARCHAR(500) NOT NULL,
  rarete_id INT NOT NULL,
  description TEXT NULL,
  FOREIGN KEY (rarete_id) REFERENCES rarete(id)
);

CREATE TABLE pokemon_user (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_p INT NOT NULL,
  id_u INT NOT NULL,
  planet_id INT NOT NULL,
  captured_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_pokemon (id_u, id_p),
  FOREIGN KEY (id_p) REFERENCES pokemon(id),
  FOREIGN KEY (id_u) REFERENCES `user`(id),
  FOREIGN KEY (planet_id) REFERENCES planete(id)
);

-- Seeds raretés
INSERT INTO rarete (nom, nombre_click, bouge, trajectoire, vitesse) VALUES
('Common', 3,  0, 'static', 0.8),
('Rare',   6,  1, 'line',   1.2),
('Epic',   10, 1, 'zigzag', 1.8),
('Legend', 14, 1, 'orbit',  2.2);

-- Seeds planètes
INSERT INTO planete (id, nom, image, propriete, forme, couleurs, texture) VALUES
(1, 'Mercure', NULL, JSON_OBJECT('gravity','3.7 m/s²','temp','-180 à 430°C'), 'sphere', 'gris', NULL),
(2, 'Vénus',   NULL, JSON_OBJECT('gravity','8.87 m/s²','temp','~462°C'), 'sphere', 'jaune/orange', NULL),
(3, 'Terre',   NULL, JSON_OBJECT('gravity','9.81 m/s²','temp','-88 à 58°C'), 'sphere', 'bleu/vert', NULL),
(4, 'Mars',    NULL, JSON_OBJECT('gravity','3.71 m/s²','temp','-125 à 20°C'), 'sphere', 'rouge', NULL),
(5, 'Jupiter', NULL, JSON_OBJECT('gravity','24.79 m/s²','temp','-145°C'), 'sphere', 'marron/beige', NULL),
(6, 'Saturne', NULL, JSON_OBJECT('rings','yes','temp','-178°C'), 'sphere', 'beige', 'rings'),
(7, 'Uranus',  NULL, JSON_OBJECT('tilt','98°','temp','-224°C'), 'sphere', 'cyan', NULL),
(8, 'Neptune', NULL, JSON_OBJECT('wind','~2100 km/h','temp','-214°C'), 'sphere', 'bleu', NULL);

INSERT INTO pokemon (id, nom, image, rarete_id, description) VALUES
(25, 'Pikachu', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png', 2, 'Un Pokémon rapide et emblématique, connu pour ses puissantes attaques électriques.'),
(1, 'Bulbizarre', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png', 1, 'Un Pokémon équilibré qui utilise les pouvoirs de la nature pour attaquer et se défendre.'),
(7, 'Carapuce', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png', 1, 'Un Pokémon aquatique très résistant, parfait pour les combats défensifs.'),
(4, 'Salamèche', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png', 1, 'Un Pokémon de feu au tempérament énergique, idéal pour les attaques directes.'),
(16, 'Roucool', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/16.png', 1, 'Un Pokémon oiseau agile qui excelle dans les déplacements rapides.'),
(175, 'Togepi', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png', 2, 'Un Pokémon rare à l’aura douce, souvent associé à la chance et au bonheur.'),
(43, 'Mystherbe', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/43.png', 1, 'Un petit Pokémon végétal discret, souvent rencontré dans les zones calmes.'),
(6, 'Dracaufeu', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png', 4, 'Un Pokémon extrêmement puissant, redouté pour ses flammes et sa présence imposante.'),
(21, 'Piafabec', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/21.png', 1, 'Un Pokémon nerveux et rapide, souvent aperçu dans les zones de départ de Mercure.')
ON DUPLICATE KEY UPDATE
  nom = VALUES(nom),
  image = VALUES(image),
  rarete_id = VALUES(rarete_id),
  description = VALUES(description);