Spacedex

Spacedex est un projet web inspiré de l’univers Pokémon, avec une interface immersive en système solaire.
Chaque planète représente un niveau du jeu, avec exploration, capture de Pokémon, Pokédex, profil joueur et authentification.

Fonctionnalités
Authentification utilisateur
Profil joueur dynamique
Système solaire interactif
Planètes cliquables
Niveaux de planète dynamiques
Système de capture avec essais limités
Victoire / défaite selon les tentatives
Pokédex avec fiches Pokémon
Captures enregistrées en base de données MySQL
Interface responsive avec menu mobile
Stack technique
Frontend
React
Vite
React Router
Tailwind CSS
Backend
Node.js
Express
JWT
bcryptjs
mysql2
dotenv
Base de données
MySQL / MariaDB
phpMyAdmin

Structure du projet
Projet_Pokemon_corto/
├── frontend/
├── backend/
├── sql/
├── .gitignore
└── README.md

Installation
Cloner le projet
git clone <URL_DU_REPO>
cd <NOM_DU_REPO>

Installer les dépendances
Frontend
cd frontend
npm install

Backend
cd ../backend
npm install

Configuration
Backend .env
PORT=3001
DB_HOST=127.0.0.1
DB_PORT=8889
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=spacedex
JWT_SECRET=your_jwt_secret

Frontend .env
VITE_API_URL=http://localhost:3001/api
Base de données

Créer la base spacedex dans phpMyAdmin puis exécuter le fichier SQL présent dans :

sql/schema.sql
Lancer le projet

Backend
cd backend
node server.js

Frontend
cd frontend
npm run dev
URLs utiles
Frontend : http://localhost:5173
Backend : http://localhost:3001
Health check : http://localhost:3001/api/health

Fonctionnement
Les utilisateurs peuvent créer un compte et se connecter
Chaque utilisateur possède un profil joueur
Les captures Pokémon sont enregistrées en base de données
Le Pokédex affiche les Pokémon capturés / non capturés
Le système de jeu fonctionne par planètes, chacune représentant un niveau
Tables principales
user
planete
rarete
pokemon
pokemon_user
Auteur

Projet réalisé par Emna Cherif.

