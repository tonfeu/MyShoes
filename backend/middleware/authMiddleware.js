/**
 * @fileoverview Middleware d'authentification pour sécuriser les routes privées.
 * Vérifie la présence et la validité du JSON Web Token (JWT).
 * @module middlewares/authMiddleware
 */

const jwt = require('jsonwebtoken');

/**
 * Fonction Middleware de filtrage des requêtes entrantes.
 * @function
 * @param {Object} req - Objet de requête Express.
 * @param {Object} res - Objet de réponse Express.
 * @param {Function} next - Fonction de rappel pour passer au middleware/contrôleur suivant.
 * @returns {void}
 */
module.exports = (req, res, next) => {
    // --- ÉTAPE 1 : EXTRACTION DU TOKEN ---
    // Récupération du header 'Authorization' (Format attendu : "Bearer <token>")
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1];

    // --- ÉTAPE 2 : VÉRIFICATION DE PRÉSENCE ---
    if (!token) {
        return res.status(401).json({ message: "Accès refusé. Token manquant." });
    }

    try {
        // --- ÉTAPE 3 : VALIDATION DE LA SIGNATURE ---
        // jwt.verify compare le token avec la clé secrète du serveur.
        const decoded = jwt.verify(
            token, 
            process.env.JWT_SECRET || 'votre_cle_secrete_ici'
        );

        // --- ÉTAPE 4 : INJECTION DE CONTEXTE ---
        // On stocke les données utilisateur décodées (id, email) dans l'objet req.
        // Cela rend ces informations accessibles directement dans le contrôleur suivant.
        req.user = decoded;

        // On autorise le passage à la suite
        next();
    } catch (err) {
        // --- GESTION D'ERREUR : TOKEN CORROMPU OU EXPIRÉ ---
        res.status(401).json({ message: "Session expirée ou token invalide." });
    }
};