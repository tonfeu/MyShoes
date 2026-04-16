/**
 * @fileoverview Configuration de la connexion à la base de données MySQL.
 * Utilise mysql2 pour le support des Promises et la gestion de pool de connexions.
 * @module config/database
 */

const mysql = require('mysql2');
require('dotenv').config(); // Chargement des variables d'environnement depuis le fichier .env

/**
 * Création d'un pool de connexions pour optimiser les ressources du serveur.
 * Le pool permet de réutiliser des connexions existantes plutôt que d'en créer une nouvelle à chaque requête.
 */
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'myshoes_db',
    
    // Paramètres d'optimisation du pool
    waitForConnections: true,    // Attend qu'une connexion se libère si le pool est plein
    connectionLimit: 10,         // Nombre maximum de connexions simultanées
    queueLimit: 0                // Pas de limite sur la file d'attente des requêtes
});

/**
 * Exportation du pool converti pour supporter les Promises.
 * Permet l'utilisation de la syntaxe async/await dans le reste de l'application.
 * @type {Object}
 */
module.exports = pool.promise();