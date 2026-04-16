/**
 * @fileoverview Point d'entrée principal du serveur MyShoes.
 * Configure le middleware, les routes et lance l'écoute sur le port spécifié.
 * @author Vanina - Bachelor CDA
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config();

// --- IMPORTATION DES ROUTEURS MODULAIRES ---
const orderRoutes = require('./routes/orderRoutes');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

/**
 * Initialisation de l'application Express.
 */
const app = express();

// --- CONFIGURATION DES MIDDLEWARES GLOBAUX ---

/** * Activation du CORS (Cross-Origin Resource Sharing).
 * Nécessaire pour permettre à ton frontend React (port 3000) d'appeler l'API (port 5000).
 */
app.use(cors());

/** * Middleware pour parser le corps des requêtes en JSON.
 * Remplace l'ancien body-parser pour intercepter les données envoyées via Axios.
 */
app.use(express.json());

// --- MONTAGE DES ROUTES ---

/**
 * Montage des routes d'authentification (Inscription / Connexion).
 */
app.use('/api/auth', authRoutes);

/**
 * Montage des routes du catalogue (Zoning, Liste, Détails).
 */
app.use('/api/products', productRoutes);

/**
 * Montage des routes de commandes (Validation panier, Historique).
 */
app.use('/api/orders', orderRoutes);

// --- DÉMARRAGE DU SERVEUR ---

/**
 * Définition du port d'écoute (Variable d'environnement ou port 5000 par défaut).
 */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`   Serveur MyShoes démarré sur le port ${PORT}`);
    console.log(`   API prête à recevoir des requêtes`);
    console.log(`========================================`);
});